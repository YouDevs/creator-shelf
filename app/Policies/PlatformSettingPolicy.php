<?php

namespace App\Policies;

use App\Models\PlatformSetting;
use App\Models\User;

class PlatformSettingPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function view(User $user, PlatformSetting $platformSetting): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, PlatformSetting $platformSetting): bool
    {
        return $user->isAdmin();
    }
}
