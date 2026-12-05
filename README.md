# Nuve

A responsive beauty storefront built with Laravel 12, Blade, Tailwind CSS (Play CDN), custom CSS, and vanilla JavaScript.

The homepage introduces Nuve with a locally served, free-license beauty campaign video. It plays once, stays on its final frame, and then reveals the portrait callouts. Perfume, skincare, and beauty links take shoppers directly to their product collections. Product cards can be added to a working in-page shopping bag; checkout is not connected.

The opening storefront leads with the campaign portrait and collection-category tiles, followed by three custom Tahsini perfume designs, three custom skincare designs (serum dropper, cream jar, and cream tube), and three custom makeup designs (lipstick, blush compact, and eyeshadow palette). All nine products are rendered in the browser with Three.js. Shoppers rotate a product by pressing and dragging horizontally; the left and right arrow keys also rotate a focused product. Hovering does not move them. The full-screen cosmetics background is rendered by the local Tahsini background script: it tumbles continuously, responds subtly to pointer movement, and shifts with page scroll. The supplied Tahsini Parfum logo appears in the header and footer.

Nuve's About section names Melina Tahsini as CEO and founder.

The Contact controls open a dialog with the founder's email address and Telegram username.

Product and campaign imagery is supplied by Unsplash and Mixkit. The Mixkit campaign clip is the free-use [woman checking her makeup at the mirror](https://mixkit.co/free-stock-video/a-young-woman-model-checks-her-makeup-at-the-mirror-52039/).

## Requirements

- PHP 8.2 or later
- Composer

## Run locally

From the project directory:

```powershell
composer install
php artisan serve
```

Open the local URL shown by Artisan (usually `http://127.0.0.1:8000`). You do not need Node.js or npm. Tailwind Play CDN and the Manrope/Playfair Display fonts load from the internet; campaign and product images are served locally.

For XAMPP, place the project in `htdocs` and open `http://localhost/Melina/`.

To run the tests:

```powershell
php artisan test
```
