<?php

use App\Models\PlatformSetting;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

it('redirects guests to login when they visit platform settings', function () {
    $response = $this->get(route('admin.settings.edit'));

    $response->assertRedirect(route('login'));
});

it('forbids regular users from viewing platform settings', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get(route('admin.settings.edit'));

    $response->assertForbidden();
});

it('renders the global commission for administrators', function () {
    $administrator = User::factory()->admin()->create();
    PlatformSetting::instance()->update(['commission_percentage' => '12.50']);

    $response = $this->actingAs($administrator)->get(route('admin.settings.edit'));

    $response->assertInertia(fn (Assert $page) => $page
        ->component('admin/settings/edit')
        ->where('platformSetting.commissionPercentage', '12.50'),
    );
});

it('allows administrators to update the global commission', function () {
    $administrator = User::factory()->admin()->create();

    $response = $this->actingAs($administrator)->patch(
        route('admin.settings.update'),
        ['commission_percentage' => '17.25'],
    );

    $response->assertRedirect(route('admin.settings.edit'));
    expect(PlatformSetting::instance()->commission_percentage)->toBe('17.25');
});

it('forbids regular users from updating the global commission', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->patch(
        route('admin.settings.update'),
        ['commission_percentage' => '17.25'],
    );

    $response->assertForbidden();
    expect(PlatformSetting::instance()->commission_percentage)->toBe('0.00');
});

it('rejects commissions outside the allowed percentage range', function () {
    $administrator = User::factory()->admin()->create();

    $response = $this->actingAs($administrator)
        ->from(route('admin.settings.edit'))
        ->patch(route('admin.settings.update'), [
            'commission_percentage' => '100.01',
        ]);

    $response->assertRedirect(route('admin.settings.edit'));
    $response->assertSessionHasErrors('commission_percentage');
    expect(PlatformSetting::instance()->commission_percentage)->toBe('0.00');
});

it('rejects commissions with more than two decimal places', function () {
    $administrator = User::factory()->admin()->create();

    $response = $this->actingAs($administrator)
        ->from(route('admin.settings.edit'))
        ->patch(route('admin.settings.update'), [
            'commission_percentage' => '12.345',
        ]);

    $response->assertRedirect(route('admin.settings.edit'));
    $response->assertSessionHasErrors('commission_percentage');
});

it('restricts platform setting policy abilities to administrators', function () {
    $administrator = User::factory()->admin()->create();
    $user = User::factory()->create();
    $platformSetting = PlatformSetting::instance();

    expect($administrator->can('view', $platformSetting))->toBeTrue()
        ->and($administrator->can('update', $platformSetting))->toBeTrue()
        ->and($user->can('view', $platformSetting))->toBeFalse()
        ->and($user->can('update', $platformSetting))->toBeFalse();
});
