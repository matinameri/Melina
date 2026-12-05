<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#4d385b">
    <meta name="description" content="Discover Nuve: considered fragrance, skincare and beauty for your daily ritual.">
    <title>Nuve — The art of your everyday</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ $assetBase }}/css/app.css">
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <script src="{{ $assetBase }}/js/app.js" defer></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
    <script src="{{ $assetBase }}/js/tahsini-bottles.js" defer></script>
    <script src="{{ $assetBase }}/js/tahsini-makeup.js" defer></script>
    <script src="{{ $assetBase }}/js/tahsini-creams.js" defer></script>
    <script src="{{ $assetBase }}/js/tahsini-background.js" defer></script>
</head>
<body>
    <main>
        <section class="landing-shell" id="explore" aria-label="Welcome to Nuve">
            <div class="landing-card bg-white">
                <header class="site-header">
                    <a class="brand" href="#explore" aria-label="Nuve home">
                        <img class="brand-logo" src="{{ $assetBase }}/images/tahsini-logo-plum.svg" alt="Tahsini Parfum">
                    </a>
                    <nav class="desktop-nav" aria-label="Shop navigation">
                        <a href="#perfume">Perfume</a>
                        <a href="#skincare">Skincare</a>
                        <a href="#beauty">Beauty</a>
                        <a href="#about">About</a>
                    </nav>
                    <div class="header-actions">
                        <button class="contact-link" type="button" data-open-contact>Contact us</button>
                        <button class="bag-toggle" type="button" data-open-bag aria-label="Open shopping bag, 0 items">
                            Bag <span class="bag-count" data-bag-count aria-live="polite">0</span>
                        </button>
                        <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false">
                            <span></span><span></span>
                        </button>
                    </div>
                </header>

                <nav class="mobile-menu" aria-label="Shop navigation" hidden>
                    <a href="#perfume">Perfume</a>
                    <a href="#skincare">Skincare</a>
                    <a href="#beauty">Beauty</a>
                    <a href="#about">About Nuve</a>
                    <button class="mobile-contact-link" type="button" data-open-contact>Contact us</button>
                </nav>

                <div class="hero-grid">
                    <section class="hero-copy">
                        <a class="community-pill" href="#about">
                            <span class="community-emblem" aria-hidden="true">✳</span>
                            <span>A little luxury, every day</span>
                        </a>
                        <p class="eyebrow"><span class="eyebrow-dot"></span> THE NUVE COLLECTION</p>
                        <h1>Beauty,<br>made personal<span class="headline-dot">.</span></h1>
                        <p class="hero-description">A fragrance to remember. A ritual to return to.<br>Little things, made beautifully yours.</p>
                        <a class="primary-button inline-flex items-center gap-3" href="#collections">
                            Discover the collection
                            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </a>
                        <p class="privacy-note">
                            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.5 13 3v4.2c0 3.1-2.1 5.8-5 7.3-2.9-1.5-5-4.2-5-7.3V3l5-1.5Z" stroke="currentColor" stroke-width="1.1"/><path d="m6 7.8 1.3 1.3L10 6.4" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            Thoughtfully chosen. Beautifully made.
                        </p>
                    </section>

                    <div class="portrait-stage" aria-label="A beauty campaign portrait">
                        <div class="portrait-glow" aria-hidden="true"></div>
                        <video
                            class="campaign-video"
                            poster="{{ $assetBase }}/images/nuve-campaign-poster.jpg"
                            preload="auto"
                            autoplay
                            muted
                            playsinline
                            aria-label="A woman enjoying a quiet moment with her beauty ritual"
                        >
                            <source src="{{ $assetBase }}/videos/nuve-campaign.mp4" type="video/mp4">
                        </video>
                        <div class="portrait-sheen" aria-hidden="true"></div>
                        <a class="scan-point scan-point-forehead" href="#skincare" aria-label="Explore skincare creams and rituals">
                            <span class="scan-cross" aria-hidden="true"></span><span class="scan-label">Nourish &amp; restore<br>Skincare</span>
                        </a>
                        <a class="scan-point scan-point-cheek" href="#beauty" aria-label="Explore beauty and color">
                            <span class="scan-cross" aria-hidden="true"></span><span class="scan-label">Color &amp; expression<br>Beauty</span>
                        </a>
                        <a class="scan-point scan-point-chin" href="#perfume" aria-label="Explore perfumes and signature scents">
                            <span class="scan-cross" aria-hidden="true"></span><span class="scan-label">A scent to remember<br>Perfume</span>
                        </a>
                        <div class="portrait-caption flex items-center gap-2">
                            <span class="caption-rule"></span>
                            <span>A little closer to you</span>
                        </div>
                        <span class="portrait-number" aria-hidden="true">NUVE — 01</span>
                    </div>

                    <aside class="insight-panel" aria-label="Explore the Nuve collection">
                        <div class="insight-heading"><span></span> MADE FOR YOUR MOMENTS</div>
                        <a class="insight-item" href="#perfume">
                            <span class="insight-icon" aria-hidden="true">
                                <svg viewBox="0 0 32 32" fill="none"><path d="M12 5h8v5h-8zM10 10h12l2 3v13H8V13l2-3Zm2 5v7m8-7v7M16 5V3" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </span>
                            <span><strong>Fine fragrance</strong><span>Find your signature<br>in every note</span></span>
                        </a>
                        <a class="insight-item" href="#skincare">
                            <span class="insight-icon" aria-hidden="true">
                                <svg viewBox="0 0 32 32" fill="none"><path d="M12 5h8v5h-8zM10 10h12v16H10zM13 15h6m-6 4h6" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </span>
                            <span><strong>Modern skincare</strong><span>Thoughtful formulas,<br>beautifully simple</span></span>
                        </a>
                        <a class="insight-item" href="#beauty">
                            <span class="insight-icon" aria-hidden="true">
                                <svg viewBox="0 0 32 32" fill="none"><path d="m16 4 3.7 7.5 8.3 1.2-6 5.8 1.4 8.2-7.4-3.9-7.4 3.9 1.4-8.2-6-5.8 8.3-1.2L16 4Z" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>
                            </span>
                            <span><strong>Everyday beauty</strong><span>Little rituals, made<br>entirely your own</span></span>
                        </a>
                        <a class="text-link" href="#collections">
                            Explore all collections
                            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </a>
                    </aside>
                </div>

                <div class="hero-footer grid items-center">
                    <span>Complimentary delivery over $100</span>
                    <span class="footer-center"><span class="footer-star">✳</span> Beautifully wrapped, always.</span>
                    <a href="#about">A little more about Nuve <span aria-hidden="true">↗</span></a>
                </div>
            </div>
            <div class="outside-note" aria-hidden="true"><span>NUVE</span><span>THE ART OF YOUR EVERYDAY</span></div>
        </section>

        <section class="collections-intro" id="collections">
            <p class="eyebrow"><span class="eyebrow-dot"></span> A WORLD OF YOUR OWN</p>
            <h2>Find your <em>feeling.</em></h2>
            <p>Three little ways to make the everyday feel extraordinary.</p>
        </section>

        <nav class="collection-tiles" aria-label="Explore product collections">
            <a class="collection-tile tile-perfume" href="#perfume">
                <img src="{{ $assetBase }}/images/perfume-amber.jpg" alt="A hand spraying a dark glass perfume bottle">
                <span class="tile-index">01 / SCENT</span>
                <span class="tile-title">Perfume</span>
                <span class="tile-cta">Discover the collection <span aria-hidden="true">↗</span></span>
            </a>
            <a class="collection-tile tile-skincare" href="#skincare">
                <img src="{{ $assetBase }}/images/skincare-serum.jpg" alt="A considered skincare ritual">
                <span class="tile-index">02 / SKIN</span>
                <span class="tile-title">Skincare</span>
                <span class="tile-cta">Discover the collection <span aria-hidden="true">↗</span></span>
            </a>
            <a class="collection-tile tile-beauty" href="#beauty">
                <img src="{{ $assetBase }}/images/beauty-color.jpg" alt="A collection of beauty essentials">
                <span class="tile-index">03 / COLOR</span>
                <span class="tile-title">Beauty</span>
                <span class="tile-cta">Discover the collection <span aria-hidden="true">↗</span></span>
            </a>
        </nav>

        <section class="shop-section shop-section-tint" id="perfume">
            <div class="shop-heading">
                <div><p class="eyebrow"><span class="eyebrow-dot"></span> 01 — THE FRAGRANCE WARDROBE</p><h2>Perfume, <em>remembered.</em></h2></div>
                <p>Tap a bottle to watch it turn through a full 360°.</p>
            </div>
            <div class="product-grid">
                <article class="product-card">
                    <div class="product-image product-3d-view">
                        <canvas class="tahsini-bottle" data-bottle="drop" tabindex="0" aria-label="Rosé Hour perfume bottle. Drag horizontally to rotate; use left and right arrow keys when focused."></canvas>
                        <span class="product-tag">NUVE SIGNATURE</span>
                    </div>
                    <div class="product-details"><div><p class="product-type">EAU DE PARFUM · 50 ML</p><h3>Rosé Hour</h3><p class="product-notes">Peach blossom · vanilla · skin musk</p></div><span class="product-price">$128</span></div>
                    <button class="add-button" type="button" data-add-to-bag data-id="rose-hour" data-name="Rosé Hour" data-price="128">Add to bag <span aria-hidden="true">＋</span></button>
                </article>
                <article class="product-card">
                    <div class="product-image product-3d-view">
                        <canvas class="tahsini-bottle" data-bottle="round" tabindex="0" aria-label="Lilac Verse perfume bottle. Drag horizontally to rotate; use left and right arrow keys when focused."></canvas>
                        <span class="product-tag">THE DISCOVERY</span>
                    </div>
                    <div class="product-details"><div><p class="product-type">EAU DE PARFUM · 50 ML</p><h3>Lilac Verse</h3><p class="product-notes">Violet · pink pepper · cedar</p></div><span class="product-price">$118</span></div>
                    <button class="add-button" type="button" data-add-to-bag data-id="lilac-verse" data-name="Lilac Verse" data-price="118">Add to bag <span aria-hidden="true">＋</span></button>
                </article>
                <article class="product-card">
                    <div class="product-image product-3d-view">
                        <canvas class="tahsini-bottle" data-bottle="flacon" tabindex="0" aria-label="Deep Fern perfume bottle. Drag horizontally to rotate; use left and right arrow keys when focused."></canvas>
                        <span class="product-tag">LIMITED EDITION</span>
                    </div>
                    <div class="product-details"><div><p class="product-type">EXTRAIT DE PARFUM · 30 ML</p><h3>Deep Fern</h3><p class="product-notes">Black fig · green moss · oud</p></div><span class="product-price">$156</span></div>
                    <button class="add-button" type="button" data-add-to-bag data-id="deep-fern" data-name="Deep Fern" data-price="156">Add to bag <span aria-hidden="true">＋</span></button>
                </article>
            </div>
            <p class="model-disclaimer">Three original Tahsini bottle designs, rendered in interactive 3D for the Nuve fragrance wardrobe.</p>
        </section>

        <section class="shop-section shop-section-tint" id="skincare">
            <div class="shop-heading">
                <div><p class="eyebrow"><span class="eyebrow-dot"></span> 02 — YOUR EVERYDAY RITUAL</p><h2>Skincare, <em>in balance.</em></h2></div>
                <p>Unhurried formulas for skin that feels at home in itself.</p>
            </div>
            <div class="product-grid">
                <article class="product-card">
                    <div class="product-image product-3d-view">
                        <canvas class="tahsini-product" data-cream="dropper" tabindex="0" aria-label="Halo Drops serum bottle. Drag horizontally to rotate; use left and right arrow keys when focused."></canvas>
                        <span class="product-tag">DAILY ESSENTIAL</span>
                    </div>
                    <div class="product-details"><div><p class="product-type">EYE &amp; CHEEKBONE SERUM · 15 ML</p><h3>Halo Drops</h3><p class="product-notes">A brightening dropper serum for eyes and cheeks</p></div><span class="product-price">$72</span></div>
                    <button class="add-button" type="button" data-add-to-bag data-id="halo-drops" data-name="Halo Drops" data-price="72">Add to bag <span aria-hidden="true">＋</span></button>
                </article>
                <article class="product-card">
                    <div class="product-image product-3d-view">
                        <canvas class="tahsini-product" data-cream="jar" tabindex="0" aria-label="Barrier Cream jar. Drag horizontally to rotate; use left and right arrow keys when focused."></canvas>
                        <span class="product-tag">BEST SELLER</span>
                    </div>
                    <div class="product-details"><div><p class="product-type">DAILY SKIN-HEALTH CREAM · 50 ML</p><h3>Barrier Cream</h3><p class="product-notes">A rich daily cream to support the skin barrier</p></div><span class="product-price">$88</span></div>
                    <button class="add-button" type="button" data-add-to-bag data-id="barrier-cream" data-name="Barrier Cream" data-price="88">Add to bag <span aria-hidden="true">＋</span></button>
                </article>
                <article class="product-card">
                    <div class="product-image product-3d-view">
                        <canvas class="tahsini-product" data-cream="tube" tabindex="0" aria-label="Night Renew cream tube. Drag horizontally to rotate; use left and right arrow keys when focused."></canvas>
                        <span class="product-tag">NIGHT RITUAL</span>
                    </div>
                    <div class="product-details"><div><p class="product-type">OVERNIGHT CREAM · 40 ML</p><h3>Night Renew</h3><p class="product-notes">An overnight repair cream in a lacquered tube</p></div><span class="product-price">$76</span></div>
                    <button class="add-button" type="button" data-add-to-bag data-id="night-renew" data-name="Night Renew" data-price="76">Add to bag <span aria-hidden="true">＋</span></button>
                </article>
            </div>
            <p class="model-disclaimer">Three original Tahsini skincare designs, rendered in interactive 3D for your everyday ritual.</p>
        </section>

        <section class="shop-section" id="beauty">
            <div class="shop-heading">
                <div><p class="eyebrow"><span class="eyebrow-dot"></span> 03 — A TOUCH OF COLOR</p><h2>Beauty, <em>your way.</em></h2></div>
                <p>Easy-to-love essentials that let your own kind of beauty shine.</p>
            </div>
            <div class="product-grid">
                <article class="product-card">
                    <div class="product-image product-3d-view">
                        <canvas class="tahsini-product" data-item="lipstick" tabindex="0" aria-label="Velvet Rouge lipstick. Drag horizontally to rotate; use left and right arrow keys when focused."></canvas>
                        <span class="product-tag">THE NUVE EDIT</span>
                    </div>
                    <div class="product-details"><div><p class="product-type">SATIN LIPSTICK · 3.5 G</p><h3>Velvet Rouge</h3><p class="product-notes">Deep garnet red · cushiony satin finish</p></div><span class="product-price">$42</span></div>
                    <button class="add-button" type="button" data-add-to-bag data-id="velvet-rouge" data-name="Velvet Rouge" data-price="42">Add to bag <span aria-hidden="true">＋</span></button>
                </article>
                <article class="product-card">
                    <div class="product-image product-3d-view">
                        <canvas class="tahsini-product" data-item="compact" tabindex="0" aria-label="Silk Flush blush compact. Drag horizontally to rotate; use left and right arrow keys when focused."></canvas>
                        <span class="product-tag">YOUR NEW FAVORITE</span>
                    </div>
                    <div class="product-details"><div><p class="product-type">PRESSED BLUSH · 6 G</p><h3>Silk Flush</h3><p class="product-notes">Rose petal · mirror compact · embossed pan</p></div><span class="product-price">$54</span></div>
                    <button class="add-button" type="button" data-add-to-bag data-id="silk-flush" data-name="Silk Flush" data-price="54">Add to bag <span aria-hidden="true">＋</span></button>
                </article>
                <article class="product-card">
                    <div class="product-image product-3d-view">
                        <canvas class="tahsini-product" data-item="palette" tabindex="0" aria-label="Golden Hour eyeshadow palette. Drag horizontally to rotate; use left and right arrow keys when focused."></canvas>
                        <span class="product-tag">LIMITED EDITION</span>
                    </div>
                    <div class="product-details"><div><p class="product-type">EYESHADOW QUAD · 4 × 2 G</p><h3>Golden Hour</h3><p class="product-notes">Champagne · rose · bronze · plum</p></div><span class="product-price">$64</span></div>
                    <button class="add-button" type="button" data-add-to-bag data-id="golden-hour" data-name="Golden Hour" data-price="64">Add to bag <span aria-hidden="true">＋</span></button>
                </article>
            </div>
            <p class="model-disclaimer">Three original Tahsini color essentials, rendered in interactive 3D for your everyday ritual.</p>
        </section>

        <section class="gift-banner">
            <span class="gift-symbol" aria-hidden="true">✳</span>
            <p class="eyebrow"><span class="eyebrow-dot"></span> A LITTLE SOMETHING EXTRA</p>
            <h2>A beautiful arrival,<br><em>every single time.</em></h2>
            <p>Every Nuve order is wrapped by hand and finished with a handwritten note. A little ritual, before the ritual.</p>
            <a class="text-link" href="#perfume">Find a gift worth keeping <span aria-hidden="true">↗</span></a>
        </section>

        <section class="about-section" id="about">
            <p class="eyebrow"><span class="eyebrow-dot"></span> FOUNDER &amp; CEO</p>
            <h2>Melina Tahsini,<br><em>founder of Nuve.</em></h2>
            <p class="founder-role">Chief Executive Officer &amp; Founder</p>
            <p>Founded by Melina Tahsini, Nuve believes the little things deserve a little more thought. A fragrance that feels like a memory. A few minutes at the mirror that belong only to you. We bring considered scent, skincare, and beauty into the rituals that make a day your own.</p>
            <button class="about-contact-link" type="button" data-open-contact>We’d love to hear from you <span aria-hidden="true">↗</span></button>
        </section>

        <footer class="page-footer">
            <a class="brand footer-brand" href="#explore" aria-label="Nuve home">
                <img class="brand-logo" src="{{ $assetBase }}/images/tahsini-logo-plum.svg" alt="Tahsini Parfum">
            </a>
            <p>A little luxury, every day.</p>
            <a href="#about">About Nuve</a>
            <button class="footer-contact-link" type="button" data-open-contact>Contact <span aria-hidden="true">↗</span></button>
            <span class="copyright">© 2026 NUVE</span>
        </footer>
    </main>

    <dialog class="bag-dialog" aria-labelledby="bag-title">
        <div class="bag-dialog-head">
            <div><p class="eyebrow"><span class="eyebrow-dot"></span> A LITTLE SOMETHING FOR YOU</p><h2 id="bag-title">Your bag <span data-dialog-bag-count>(0)</span></h2></div>
            <button class="dialog-close" type="button" aria-label="Close shopping bag" data-close-bag>×</button>
        </div>
        <div class="bag-items" data-bag-items></div>
        <div class="bag-empty" data-bag-empty>Your bag is waiting for something lovely.</div>
        <div class="bag-summary" data-bag-summary hidden>
            <span>Subtotal</span><strong data-bag-subtotal>$0</strong>
        </div>
        <p class="bag-note">Complimentary delivery on orders over $100.</p>
        <button class="checkout-button" type="button" data-checkout>Continue to checkout <span aria-hidden="true">→</span></button>
        <p class="checkout-note" data-checkout-note hidden>Checkout isn’t connected in this storefront demo.</p>
    </dialog>
    <dialog class="contact-dialog" aria-labelledby="contact-title">
        <div class="bag-dialog-head">
            <div><p class="eyebrow"><span class="eyebrow-dot"></span> WE’RE HERE FOR YOU</p><h2 id="contact-title">Let’s <em>connect.</em></h2></div>
            <button class="dialog-close" type="button" aria-label="Close contact information" data-close-contact>×</button>
        </div>
        <p class="contact-intro">Questions, notes, or a little beauty advice — reach out anytime.</p>
        <a class="contact-method" href="mailto:melinatahsini82@gmail.com"><span>Email</span><strong>melinatahsini82@gmail.com</strong><span aria-hidden="true">↗</span></a>
        <a class="contact-method" href="https://t.me/Melinaaath" target="_blank" rel="noopener noreferrer"><span>Telegram</span><strong>@Melinaaath</strong><span aria-hidden="true">↗</span></a>
    </dialog>
    <p class="cart-toast" role="status" aria-live="polite" data-cart-toast></p>
</body>
</html>
