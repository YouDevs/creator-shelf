<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Store;
use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    /**
     * Display the platform owner's dashboard.
     */
    public function __invoke(): Response
    {
        Gate::authorize('administer-platform');

        $storeCount = Store::query()->count();
        $stores = Store::query()
            ->with('user:id,name,last_name,email')
            ->latest('created_at')
            ->get()
            ->map(fn (Store $store): array => [
                'id' => $store->id,
                'owner' => [
                    'name' => trim(implode(' ', array_filter([
                        $store->user->name,
                        $store->user->last_name,
                    ]))),
                    'email' => $store->user->email,
                ],
                'title' => $store->title,
                'subdomain' => $store->subdomain,
                'createdAt' => $store->created_at?->toISOString(),
            ])
            ->values();

        return Inertia::render('admin/index', [
            'stats' => [
                'users' => User::query()->count(),
                'stores' => $storeCount,
            ],
            'stores' => $stores,
        ]);
    }
}
