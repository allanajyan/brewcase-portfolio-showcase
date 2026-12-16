=== Brewcase – Portfolio Showcase ===
Contributors: lyannajyan
Tags: portfolio, gallery, projects, shortcode, masonry
Requires at least: 6.3
Tested up to: 7.1
Requires PHP: 8.0
Stable tag: 2.6.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Create multiple portfolios, organize projects and galleries, and customize their appearance without writing code.

== Description ==

A lightweight portfolio manager by an indie WordPress developer who didn't want to pay for a premium plugin just to showcase their own work. Multiple portfolios, project galleries, and simple display controls.

Features:

* Multiple portfolios with individual shortcodes.
* Grid, masonry and card layouts.
* Project galleries, descriptions and optional links.
* Drag-and-drop ordering, instant name search and project type filters in the Projects tab.
* Project type manager with add/edit dialogs, optional admin colors and safe deletion.
* Customizable typography, colors, hover effects and pagination.
* Numbered pages, dots, previous/next and Load More navigation.

== Installation ==

1. Install and activate the plugin.
2. Go to Portfolios in the WordPress admin menu.
3. Create a portfolio and add your projects.
4. Copy the [brewcase_portfolio] shortcode into a shortcode-compatible page or block.

== Frequently Asked Questions ==

= Do I need Elementor or ACF? =

No. The plugin uses WordPress's own administration interface and Media Library.

= Will deactivation delete my portfolios? =

No. Portfolio records remain stored in the WordPress database.

== Changelog ==

= 2.6.0 =
* Integrated drag-and-drop project ordering and accessible arrow controls into Projects with automatic saving.
* Added name search, type filtering, alphabetical sorting and quick duplication.
* Redesigned Project Types with add/edit dialogs, project counts, admin-only category colors and safe deletion.

= 2.5.0 =
* Renamed the plugin and introduced a unique prefix for registrations and storage.
* Removed generic and legacy shortcode registrations; added [brewcase_portfolio].
* Lowered the admin menu position and preserved existing data through migration.


= 2.4.0 =
* Refined the administration interface and grouped display settings.
* Improved media guidance, empty states and save controls.
* Updated plugin description and license metadata.

= 2.3.0 =
* Added customizable pagination styles, colors, borders and labels.

= 2.2.0 =
* Added project title, hover, image and filter customization.

= 2.1.1 =
* Added manual project ordering.

== License ==

This plugin is licensed under the GNU General Public License, version 2 or (at your option) any later version.

== Upgrade Notice ==

= 2.6.0 =
Projects and project ordering are now managed in one tab. Existing portfolios, project types and shortcodes are preserved.

= 2.5.0 =
Renamed from Simple Custom Portfolio. Back up your database, deactivate the old plugin before activating this version, and replace existing [portfolio], [simple_portfolio], or [scp_portfolio], or [tggps_portfolio] shortcodes with [brewcase_portfolio], keeping the same attributes. Existing portfolio data is copied from the previous prefixed option or the original option when the new option is first initialized. The old data is retained as a backup.

== Source Code ==

All original PHP, JavaScript and CSS source files are included in the distributed plugin. No compilation, minification step, external build tools or proprietary runtime dependencies are required. WordPress supplies jQuery and jQuery UI Sortable.

Branding: Brewcase is part of the Promptuccino family by The Geekly Gal. The bundled coffee-cup SVG is the original Promptuccino brand mark, included locally with the plugin. No external requests are needed for branding.
