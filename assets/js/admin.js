(function($){'use strict';
function sync(box){box.find('input[type=hidden]').val(box.find('.brewcase-thumb').map(function(){return $(this).attr('data-id');}).get().join(','));}
function controls(box){if(box.attr('data-multiple')!=='1')return;const thumbs=box.find('.brewcase-thumbs');thumbs.find('.brewcase-thumb').each(function(){const t=$(this);if(t.find('.brewcase-remove').length)return; $('<button type="button" class="button brewcase-remove" aria-label="Remove image">×</button>').appendTo(t);$('<button type="button" class="button brewcase-move" data-direction="-1" aria-label="Move image earlier">←</button>').appendTo(t);$('<button type="button" class="button brewcase-move" data-direction="1" aria-label="Move image later">→</button>').appendTo(t);});if($.fn.sortable){if(thumbs.hasClass('ui-sortable'))thumbs.sortable('refresh');else thumbs.sortable({items:'.brewcase-thumb',cancel:'button',update:function(){sync(box);}});}}
$(function(){$('.brewcase-media').each(function(){controls($(this));});});
$(document).on('click','.brewcase-pick',function(){const box=$(this).closest('.brewcase-media'),multiple=box.attr('data-multiple')==='1',field=box.find('input[type=hidden]'),frame=wp.media({title:multiple?'Choose gallery images':'Choose an image',library:{type:'image'},multiple:multiple});frame.on('open',function(){const selection=frame.state().get('selection');String(field.val()).split(',').filter(Boolean).forEach(function(id){const attachment=wp.media.attachment(Number(id));attachment.fetch();selection.add(attachment);});});frame.on('select',function(){const selected=frame.state().get('selection').toJSON();field.val(selected.map(x=>x.id).join(','));const thumbs=box.find('.brewcase-thumbs').empty();selected.forEach(x=>{const t=$('<div class="brewcase-thumb">').attr('data-id',x.id).appendTo(thumbs);$('<img>').attr({src:x.sizes?.thumbnail?.url||x.url,alt:x.alt||''}).appendTo(t);});controls(box);});frame.open();});
$(document).on('click','.brewcase-remove',function(){const box=$(this).closest('.brewcase-media');$(this).closest('.brewcase-thumb').remove();sync(box);});
$(document).on('click','.brewcase-move',function(){const t=$(this).closest('.brewcase-thumb'),box=t.closest('.brewcase-media');if($(this).attr('data-direction')==='-1')t.insertBefore(t.prev('.brewcase-thumb'));else t.insertAfter(t.next('.brewcase-thumb'));sync(box);});
$(document).on('click','.brewcase-clear',function(){const box=$(this).closest('.brewcase-media');box.find('input[type=hidden]').val('');box.find('.brewcase-thumbs').empty();});
$(document).on('click','.brewcase-copy',async function(){const input=$(this).siblings('.brewcase-code')[0];if(!input)return;let ok=false;try{await navigator.clipboard.writeText(input.value);ok=true;}catch(e){input.select();ok=document.execCommand('copy');}if(ok){const b=$(this);b.text('Copied!');setTimeout(()=>b.text('Copy shortcode'),1800);}});
$(document).on('click','.brewcase-delete',function(e){if(!window.confirm('Delete this item? This cannot be undone.'))e.preventDefault();});})(jQuery);

/* Replace only the slots occupied by visible projects; hidden projects stay put. */
function brewcaseMergeOrder(full, visible) {
    const selected = new Set(visible);
    let offset = 0;
    return full.map(id => selected.has(id) ? visible[offset++] : id);
}
(function ($) {
    'use strict';
    $(function () {
        const manager = $('.brewcase-project-manager');
        if (!manager.length) return;
        const list = manager.find('.brewcase-project-sort');
        const rows = list.children('.brewcase-project-row').get();
        const byId = new Map(rows.map(row => [row.dataset.projectId, row]));
        const search = manager.find('.brewcase-project-search');
        const filter = manager.find('.brewcase-project-filter');
        const mode = manager.find('.brewcase-project-sort-mode');
        const status = manager.find('.brewcase-order-status');
        let saved = rows.map(row => row.dataset.projectId);
        let saving = false, locked = false;
        const sortable = typeof $.fn.sortable === 'function';
        const visibleRows = () => list.children('.brewcase-project-row').filter(function () { return !this.hidden; });
        const canMove = () => !saving && !locked && mode.val() === 'manual';
        function arrange() {
            const query = search.val().trim().toLocaleLowerCase(), type = filter.val();
            let order = saved.slice();
            if (mode.val() !== 'manual') {
                const direction = mode.val() === 'az' ? 1 : -1;
                order.sort((a,b) => direction * byId.get(a).dataset.name.localeCompare(byId.get(b).dataset.name, undefined, { sensitivity: 'base', numeric: true }));
            }
            order.forEach(id => {
                const row = byId.get(id);
                row.hidden = !row.dataset.name.toLocaleLowerCase().includes(query) ||
                    (type !== '' && !JSON.parse(row.dataset.types).includes(type));
                list.append(row);
            });
            const visible = visibleRows();
            manager.find('.brewcase-project-count').text('Showing ' + visible.length + ' of ' + rows.length + ' projects');
            manager.find('.brewcase-no-results').prop('hidden', visible.length !== 0);
            manager.find('.brewcase-reorder-hint').toggle(mode.val() === 'manual');
            manager.toggleClass('brewcase-reorder-disabled', !canMove());
            list.find('.brewcase-order-move').prop('disabled', true);
            visible.each(function(i) {
                $(this).find('[data-direction="-1"]').prop('disabled', !canMove() || i === 0);
                $(this).find('[data-direction="1"]').prop('disabled', !canMove() || i === visible.length-1);
            });
            if (sortable) {
                list.sortable('option', 'disabled', !canMove() || visible.length < 2);
                list.sortable('refresh');
            }
        }
        function setBusy(busy) {
            saving = busy;
            manager.find('.brewcase-project-controls :input, .brewcase-row-actions button').prop('disabled', busy);
            manager.attr('aria-busy', busy ? 'true' : 'false');
        }
        function saveOrder(focusId, direction) {
            if (!canMove()) return;
            const next = brewcaseMergeOrder(saved, visibleRows().map(function() { return this.dataset.projectId; }).get());
            if (next.every((id,i) => id === saved[i])) { arrange(); return; }
            setBusy(true);
            status.removeClass('is-error').text('Saving order…');
            if (sortable) list.sortable('disable');
            $.ajax({
                url: brewcaseAdmin.ajaxUrl, method: 'POST', dataType: 'json', timeout: 15000,
                data: { action: 'brewcase_order', nonce: brewcaseAdmin.nonce, id: manager.attr('data-portfolio'),
                    base_order: saved.join(','), project_order: next.join(',') }
            }).done(function(response) {
                if (!response.success) {
                    locked = true;
                    status.addClass('is-error').text('Could not verify save. Refresh to retry.');
                    return;
                }
                saved = next;
                status.text('✓ Order saved.');
            }).fail(function(xhr) {
                locked = true;
                const message = xhr.responseJSON?.data?.message;
                status.addClass('is-error').text(message || 'Could not verify save. Refresh to retry.');
            }).always(function() {
                setBusy(false);
                arrange();
                if (focusId && !locked) {
                    const row = $(byId.get(focusId));
                    const preferred = row.find('[data-direction="' + direction + '"]:not(:disabled)');
                    (preferred.length ? preferred : row.find('.brewcase-order-move:not(:disabled)').first()).trigger('focus');
                }
            });
        }
        if (sortable) list.sortable({items: '> .brewcase-project-row:visible', handle: '.brewcase-drag', axis:'y', placeholder:'brewcase-sort-placeholder', forcePlaceholderSize:true, update:function(){ saveOrder(); }});
        manager.on('input change', '.brewcase-project-search, .brewcase-project-filter, .brewcase-project-sort-mode', arrange);
        manager.on('click', '.brewcase-reset-filters', function(){ search.val(''); filter.val(''); mode.val('manual'); arrange(); });
        list.on('click', '.brewcase-order-move', function(){
            if (!canMove()) return;
            const row = $(this).closest('.brewcase-project-row'), visible = visibleRows(), index = visible.index(row);
            const direction = Number(this.dataset.direction), target = visible.eq(index + direction);
            if (index + direction < 0 || index + direction >= visible.length) return;
            if (direction < 0) row.insertBefore(target); else row.insertAfter(target);
            saveOrder(row.attr('data-project-id'), direction);
        });
        manager.on('click', 'a', function(e){ if (saving) e.preventDefault(); });
        window.addEventListener('beforeunload', function(e){ if (saving) { e.preventDefault(); e.returnValue = ''; } });
        arrange();
    });
    $(function(){
        const dialog = document.querySelector('.brewcase-type-dialog');
        if (!dialog) return;
        const form = dialog.querySelector('form');
        let opener;
        $('.brewcase-type-open').on('click', function(){
            opener = this;
            const editing = this.dataset.mode === 'edit';
            form.reset();
            form.elements.op.value = editing ? 'type_edit' : 'type_add';
            form.elements.old_type.value = editing ? this.dataset.type : '';
            form.elements.type_name.value = editing ? this.dataset.type : '';
            form.elements.type_color.value = editing ? this.dataset.color : 'mocha';
            dialog.querySelector('h2').textContent = editing ? 'Edit Project Type' : 'Add Project Type';
            dialog.querySelector('.brewcase-type-submit').textContent = editing ? 'Save Changes' : 'Add Project Type';
            dialog.showModal();
            form.elements.type_name.focus();
        });
        $(dialog).on('click','.brewcase-type-close',function(){ dialog.close(); });
        dialog.addEventListener('close',function(){ if(opener) opener.focus(); });
        $(document).on('click','.brewcase-type-delete',function(e){
            if(!window.confirm('Delete this project type? It will be removed from assigned projects, but the projects themselves will not be deleted.'))e.preventDefault();
        });
    });
})(jQuery);

(function($){'use strict';$(function(){const form=$('.brewcase-settings-group').first().closest('form');if(!form.length)return;form.on('input change','input,select,textarea',function(){form.find('.brewcase-save-status').text('Unsaved changes. Save to apply your settings.');});form[0].addEventListener('invalid',function(e){const section=e.target.closest('details');if(section)section.open=true;},true);});})(jQuery);
