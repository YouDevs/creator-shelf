<?php

use App\Models\Store;
use App\Models\User;
use Illuminate\Support\Facades\Gate;

it('creates regular users without administrative access', function () {
    $user = User::factory()->create();

    expect($user->is_admin)->toBeFalse()
        ->and($user->isAdmin())->toBeFalse();
});

it('grants platform administration only to users marked as administrators', function () {
    $administrator = User::factory()->admin()->create();
    $user = User::factory()->create();

    expect(Gate::forUser($administrator)->allows('administer-platform'))->toBeTrue()
        ->and(Gate::forUser($user)->allows('administer-platform'))->toBeFalse();
});

it('allows an administrator to update any store', function () {
    $administrator = User::factory()->admin()->create();
    $store = Store::factory()->create();

    $response = $this->actingAs($administrator)->patch(route('stores.update', $store), [
        'title' => 'Updated by administrator',
        'description' => 'Updated by the platform administrator.',
    ]);

    $response->assertRedirect(route('stores.edit', $store));
    $this->assertDatabaseHas('stores', [
        'id' => $store->id,
        'title' => 'Updated by administrator',
    ]);
});

it('forbids a regular user from updating another users store', function () {
    $user = User::factory()->create();
    $store = Store::factory()->create();

    $response = $this->actingAs($user)->patch(route('stores.update', $store), [
        'title' => 'Unauthorized update',
        'description' => 'This update must be rejected.',
    ]);

    $response->assertForbidden();
    $this->assertDatabaseMissing('stores', [
        'id' => $store->id,
        'title' => 'Unauthorized update',
    ]);
});
