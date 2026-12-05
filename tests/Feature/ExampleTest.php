<?php

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    public function test_the_storefront_displays_its_collections_and_campaign_video(): void
    {
        $response = $this->get('/');

        $response->assertOk()
            ->assertSee('Perfume')
            ->assertSee('Skincare')
            ->assertSee('Beauty')
            ->assertSee('About')
            ->assertSee('nuve-campaign.mp4')
            ->assertSee('data-bottle="drop"', false)
            ->assertSee('data-bottle="round"', false)
            ->assertSee('data-bottle="flacon"', false)
            ->assertSee('data-item="lipstick"', false)
            ->assertSee('data-item="compact"', false)
            ->assertSee('data-item="palette"', false)
            ->assertSee('data-cream="dropper"', false)
            ->assertSee('data-cream="jar"', false)
            ->assertSee('data-cream="tube"', false)
            ->assertSee('tahsini-background.js')
            ->assertSee('tahsini-makeup.js')
            ->assertSee('tahsini-creams.js')
            ->assertSee('images/tahsini-logo-plum.svg')
            ->assertSee('href="#skincare" aria-label="Explore skincare creams and rituals"', false)
            ->assertSee('href="#beauty" aria-label="Explore beauty and color"', false)
            ->assertSee('href="#perfume" aria-label="Explore perfumes and signature scents"', false)
            ->assertSee('Nourish &amp; restore', false)
            ->assertSee('Color &amp; expression', false)
            ->assertSee('A scent to remember')
            ->assertSee('Melina Tahsini')
            ->assertSee('Chief Executive Officer & Founder')
            ->assertSee('Drag horizontally to rotate')
            ->assertDontSee('Spin 360°')
            ->assertSee('data-add-to-bag', false)
            ->assertSee('melinatahsini82@gmail.com')
            ->assertSee('https://t.me/Melinaaath')
            ->assertSee('data-open-contact', false)
            ->assertDontSee('sketchfab.com')
            ->assertDontSee('97038c2b5b7d44b1851ba9e33fbd20d7')
            ->assertDontSee('Get the app')
            ->assertDontSee('Transformations');

        $this->assertSame(9, substr_count($response->getContent(), 'data-add-to-bag'));
        $content = $response->getContent();
        $this->assertSame(2, substr_count($content, 'images/tahsini-logo-plum.svg'));
        $this->assertSame(1, substr_count($content, 'images/perfume-amber.jpg'));
        $collectionNav = strpos($content, '<nav class="collection-tiles"');
        $collectionNavEnd = strpos($content, '</nav>', $collectionNav);
        $this->assertGreaterThan(
            $collectionNavEnd,
            strpos($content, '<section class="shop-section shop-section-tint" id="perfume"')
        );
        $this->assertSame(9, substr_count($content, 'tabindex="0" aria-label="'));
    }
}
