# <img src="assets/images/promptuccino-mark.svg" width="36" alt=""> Brewcase – Portfolio Showcase

**Your best work, freshly brewed.**

![Version](https://img.shields.io/badge/version-2.6.0-674634)
![License](https://img.shields.io/badge/license-GPLv2%20or%20later-a36b3d)
![WordPress](https://img.shields.io/badge/WordPress-6.3%2B-674634)

A lightweight portfolio manager by an indie WordPress developer who didn't want to pay for a premium plugin just to showcase their own work. Multiple portfolios, project galleries, and simple display controls.

Brewcase (formerly Simple Custom Portfolio) is part of the [Promptuccino](https://promptuccino.com/) family, developed by [The Geekly Gal](https://projects.thegeeklygal.com/).

**KISS: Keep It Simple, Stupid.**

## Features

- Create multiple independent portfolios, each with its own shortcode.
- Showcase projects with cover images, galleries, descriptions and optional website links.
- Choose grid, masonry or card layouts.
- Manage project types with add/edit dialogs, category colors, project counts and safe deletion.
- Search projects by name, filter by type, or sort alphabetically.
- Reorder projects directly in the Projects tab with drag-and-drop, arrow controls and automatic saving. Reorder gallery images independently.
- Customize typography, colors, spacing, image cropping and hover effects.
- Choose numbered pagination, dots, previous/next buttons, Load More or no pagination.
- Manage everything in a soft, coffee-inspired WordPress dashboard.
- No ACF, page builder or custom post type dependency.

## Installation

1. Obtain the Brewcase plugin ZIP, with the internal folder named `brewcase-portfolio-showcase`.
2. In WordPress, go to **Plugins → Add New Plugin → Upload Plugin**.
3. Upload the ZIP, install and activate.
4. Open **Portfolios → All Portfolios** in the admin sidebar.

For developers packaging a checkout of this repository:

```bash
git archive --format=zip --prefix=brewcase-portfolio-showcase/ -o brewcase-portfolio-showcase-v2.6.0.zip HEAD
```

## How to use

1. Create a portfolio with a name, optional cover and description. Add categories in Project Types.
2. Open the Projects tab and click **Add Project**.
3. Add project details, images and an optional website link.
4. Use **Display Settings** to customize the appearance.
5. Copy the portfolio-specific shortcode into a Gutenberg Shortcode block, Elementor Shortcode widget or another shortcode-compatible builder.

### Shortcode

```text
[brewcase_portfolio id="YOUR-PORTFOLIO-ID"]
```

Optional layout overrides:

```text
[brewcase_portfolio id="YOUR-PORTFOLIO-ID" layout="masonry" columns="3"]
```

Clicking a project opens a gallery with image navigation, thumbnails, project details and an optional website link. On smaller screens, details appear below the gallery.

## Appearance customization
Display Settings groups controls into expandable Layout & general, Project titles & hover styling, Cover images, Filter appearance, and Pagination sections. Save once to apply all changes. Display Settings includes title visibility (always, hover/focus or hidden), font family, weight, alignment, padding, normal and hover colors, cover image fit and position, image hover effects, and filter alignment and colors. Custom fonts must already be loaded by the site. Hover-only titles remain visible on touch-only devices; hidden titles remain accessible in the gallery. Filters default to centered.

## Pagination and gallery management
In Display Settings, choose None, Numbered pages, Bullets / dots, Previous / Next or Load More and set 1–100 projects per page. Existing portfolios default to None. Pagination appearance is configurable per portfolio: alignment, font size and weight, spacing, padding, dot size, border width and radius, normal/active/hover colors, navigation labels and project count visibility. Filtering resets pagination; each shortcode instance works independently. Pagination is client-side, so all project markup is rendered initially. Search by project name or filter by type directly in the Projects tab. Select Manual order to drag projects or use arrow controls; the order saves automatically. When filtered, hidden projects keep their positions. Alphabetical sorting is for the admin view only. Add, rename and color-code types in Project Types; deleting a type removes its assignments but keeps projects. The saved order applies to all frontend layouts and pagination. Gallery images can be reordered by dragging or arrow buttons and removed individually.

## Storage and permissions
No custom post type, block editor or ACF dependency. Structured portfolio and project records are stored in a non-autoloaded WordPress option; images remain in the Media Library. Administrator access is required. Intended for small to medium portfolios, not a large multi-editor content system. No independent project URLs.


## Requirements
WordPress 6.3+, PHP 8.0+, modern browser with native dialog support. GPL-2.0-or-later.

## Upgrading from Simple Custom Portfolio

Back up your database and deactivate the old plugin before activating Brewcase. The new plugin copies existing portfolio records from the previous database option on first use; original records are retained.

Replace old shortcode tags (`portfolio`, `simple_portfolio`, `scp_portfolio`, or `tggps_portfolio`) with `brewcase_portfolio`, preserving the existing ID and other attributes.

For older 1.x installations, the portfolio list includes an import for published legacy projects. Old project URLs and individual image captions/links are not preserved by that import.

## Source code and license

All original PHP, JavaScript, CSS and SVG source files are included in the distributed plugin. No external build tools or compilation are required. WordPress provides jQuery and jQuery UI Sortable.

Licensed under [GPLv2 or later](https://www.gnu.org/licenses/gpl-2.0.html).

## The Promptuccino family

Brewcase uses the original Promptuccino coffee-cup mark, bundled locally without external branding requests. The coffee-inspired styling applies to the admin interface, not to your public portfolio design.

Explore [Promptuccino](https://promptuccino.com/) or visit [The Geekly Gal](https://projects.thegeeklygal.com/).

For changes, see the [changelog](CHANGELOG.md). Report bugs through [GitHub Issues](https://github.com/allanajyan/simple-custom-portfolio/issues).
