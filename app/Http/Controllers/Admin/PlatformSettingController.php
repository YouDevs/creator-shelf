<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdatePlatformSettingRequest;
use App\Models\PlatformSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class PlatformSettingController extends Controller
{
    /**
     * Show the global platform settings.
     */
    public function edit(): Response
    {
        $platformSetting = PlatformSetting::instance();
        Gate::authorize('view', $platformSetting);

        return Inertia::render('admin/settings/edit', [
            'platformSetting' => [
                'commissionPercentage' => $platformSetting->commission_percentage,
            ],
        ]);
    }

    /**
     * Update the global platform settings.
     */
    public function update(UpdatePlatformSettingRequest $request): RedirectResponse
    {
        $platformSetting = PlatformSetting::instance();
        Gate::authorize('update', $platformSetting);
        $platformSetting->update($request->validated());

        return to_route('admin.settings.edit')->with('success', 'Platform settings updated.');
    }
}
