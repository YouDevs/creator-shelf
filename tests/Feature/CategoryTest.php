<?php

use App\Models\Category;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

it('redirects guests to login when they visit category administration', function () {
    $response = $this->get(route('admin.categories.index'));

    $response->assertRedirect(route('login'));
});

it('forbids regular users from viewing category administration', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get(route('admin.categories.index'));

    $response->assertForbidden();
});

it('renders categories for administrators', function () {
    $administrator = User::factory()->admin()->create();
    $category = Category::factory()->create([
        'name' => 'UI Kits',
        'slug' => 'ui-kits',
    ]);

    $response = $this->actingAs($administrator)->get(route('admin.categories.index'));

    $response->assertInertia(fn (Assert $page) => $page
        ->component('admin/categories/index')
        ->where('categories.0.id', $category->id)
        ->where('categories.0.name', 'UI Kits')
        ->where('categories.0.slug', 'ui-kits'),
    );
});

it('allows administrators to create a category', function () {
    $administrator = User::factory()->admin()->create();

    $response = $this->actingAs($administrator)->post(route('admin.categories.store'), [
        'name' => 'Audio Presets',
        'slug' => 'audio-presets',
    ]);

    $response->assertRedirect(route('admin.categories.index'));
    $this->assertDatabaseHas('categories', [
        'name' => 'Audio Presets',
        'slug' => 'audio-presets',
    ]);
});

it('forbids regular users from creating categories', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post(route('admin.categories.store'), [
        'name' => 'Unauthorized Category',
        'slug' => 'unauthorized-category',
    ]);

    $response->assertForbidden();
    $this->assertDatabaseMissing('categories', [
        'slug' => 'unauthorized-category',
    ]);
});

it('rejects duplicate category names and slugs', function () {
    $administrator = User::factory()->admin()->create();
    Category::factory()->create([
        'name' => 'UI Kits',
        'slug' => 'ui-kits',
    ]);

    $response = $this->actingAs($administrator)
        ->from(route('admin.categories.create'))
        ->post(route('admin.categories.store'), [
            'name' => 'UI Kits',
            'slug' => 'ui-kits',
        ]);

    $response->assertRedirect(route('admin.categories.create'));
    $response->assertSessionHasErrors(['name', 'slug']);
});

it('rejects missing category fields', function () {
    $administrator = User::factory()->admin()->create();

    $response = $this->actingAs($administrator)
        ->from(route('admin.categories.create'))
        ->post(route('admin.categories.store'));

    $response->assertRedirect(route('admin.categories.create'));
    $response->assertSessionHasErrors(['name', 'slug']);
});

it('allows administrators to update a category', function () {
    $administrator = User::factory()->admin()->create();
    $category = Category::factory()->create();

    $response = $this->actingAs($administrator)->patch(
        route('admin.categories.update', $category),
        [
            'name' => 'Updated Category',
            'slug' => 'updated-category',
        ],
    );

    $response->assertRedirect(route('admin.categories.index'));
    $this->assertDatabaseHas('categories', [
        'id' => $category->id,
        'name' => 'Updated Category',
        'slug' => 'updated-category',
    ]);
});

it('allows administrators to delete a category', function () {
    $administrator = User::factory()->admin()->create();
    $category = Category::factory()->create();

    $response = $this->actingAs($administrator)->delete(
        route('admin.categories.destroy', $category),
    );

    $response->assertRedirect(route('admin.categories.index'));
    $this->assertDatabaseMissing('categories', ['id' => $category->id]);
});

it('allows administrators to use every category policy ability', function () {
    $administrator = User::factory()->admin()->create();
    $category = Category::factory()->create();

    expect($administrator->can('viewAny', Category::class))->toBeTrue()
        ->and($administrator->can('create', Category::class))->toBeTrue()
        ->and($administrator->can('update', $category))->toBeTrue()
        ->and($administrator->can('delete', $category))->toBeTrue();
});

it('denies regular users every category policy ability', function () {
    $user = User::factory()->create();
    $category = Category::factory()->create();

    expect($user->can('viewAny', Category::class))->toBeFalse()
        ->and($user->can('create', Category::class))->toBeFalse()
        ->and($user->can('update', $category))->toBeFalse()
        ->and($user->can('delete', $category))->toBeFalse();
});
