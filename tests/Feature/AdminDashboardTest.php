<?php

use App\Models\Store;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

it('redirects guests to login when they visit the platform dashboard', function () {
    $response = $this->get(route('admin.dashboard'));

    $response->assertRedirect(route('login'));
});

it('forbids regular users from viewing the platform dashboard', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get(route('admin.dashboard'));

    $response->assertForbidden();
});

it('renders global counts and stores for administrators', function () {
    $administrator = User::factory()->admin()->create();
    $firstOwner = User::factory()->create([
        'name' => 'Ada Lovelace',
        'last_name' => null,
        'email' => 'ada@example.com',
    ]);
    $secondOwner = User::factory()->create([
        'name' => 'Grace Hopper',
        'last_name' => null,
        'email' => 'grace@example.com',
    ]);
    $firstStore = Store::factory()->for($firstOwner)->create([
        'title' => 'Analytical Engines',
        'subdomain' => 'analytical-engines',
        'created_at' => now()->subDay(),
    ]);
    $secondStore = Store::factory()->for($secondOwner)->create([
        'title' => 'Compiler Works',
        'subdomain' => 'compiler-works',
        'created_at' => now(),
    ]);

    $response = $this->actingAs($administrator)->get(route('admin.dashboard'));

    $response->assertInertia(fn (Assert $page) => $page
        ->component('admin/index')
        ->where('stats.users', 3)
        ->where('stats.stores', 2)
        ->has('stores', 2)
        ->where('stores.0.id', $secondStore->id)
        ->where('stores.0.owner.name', 'Grace Hopper')
        ->where('stores.0.owner.email', 'grace@example.com')
        ->where('stores.0.title', 'Compiler Works')
        ->where('stores.0.subdomain', 'compiler-works')
        ->where('stores.0.createdAt', $secondStore->created_at->toISOString())
        ->where('stores.1.id', $firstStore->id)
        ->where('stores.1.owner.name', 'Ada Lovelace')
        ->where('stores.1.owner.email', 'ada@example.com')
        ->where('stores.1.title', 'Analytical Engines')
        ->where('stores.1.subdomain', 'analytical-engines')
        ->where('stores.1.createdAt', $firstStore->created_at->toISOString()),
    );
});

it('allows administrators to see stores outside their own account', function () {
    $administrator = User::factory()->admin()->create();
    $owner = User::factory()->create();
    $store = Store::factory()->for($owner)->create();

    $response = $this->actingAs($administrator)->get(route('admin.dashboard'));

    $response->assertInertia(fn (Assert $page) => $page
        ->has('stores', 1)
        ->where('stores.0.id', $store->id),
    );
});
