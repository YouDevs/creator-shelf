import { Head, Link } from '@inertiajs/react';

import CategoryController from '@/actions/App/Http/Controllers/Admin/CategoryController';
import PlatformSettingController from '@/actions/App/Http/Controllers/Admin/PlatformSettingController';
import { MetricCard } from '@/components/creator-dashboard/metric-card';
import { Badge } from '@/components/marketplace/badge';
import { SectionHeading } from '@/components/marketplace/section-heading';
import type {
    PlatformDashboardStats,
    PlatformStoreSummary,
} from '@/types/admin-dashboard';

const dateFormatter = new Intl.DateTimeFormat('es-ES', {
    dateStyle: 'medium',
});

function formatDate(value: string): string {
    return dateFormatter.format(new Date(value));
}

export default function AdminDashboard({
    stats,
    stores,
}: {
    stats: PlatformDashboardStats;
    stores: PlatformStoreSummary[];
}) {
    return (
        <div className="flex flex-col gap-xl">
            <Head title="Platform Overview" />

            <header className="flex flex-col gap-md">
                <div>
                    <p className="mb-xs font-label-mono text-label-mono text-primary">
                        PLATFORM ADMIN
                    </p>
                    <SectionHeading className="normal-case">
                        Platform overview
                    </SectionHeading>
                    <p className="mt-xs max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
                        Monitor the marketplace and manage its global
                        configuration from one place.
                    </p>
                </div>
            </header>

            <section className="grid gap-md sm:grid-cols-2">
                <MetricCard
                    badgeTone="primary"
                    description="Registered accounts on the platform"
                    icon="group"
                    label="ACCOUNTS"
                    value={stats.users.toLocaleString('es-ES')}
                    variant="primary"
                />
                <MetricCard
                    badgeTone="secondary"
                    description="Stores created by providers"
                    icon="storefront"
                    label="STORES"
                    value={stats.stores.toLocaleString('es-ES')}
                    variant="neutral"
                />
            </section>

            <section className="flex flex-col gap-md">
                <div className="flex flex-col items-start justify-between gap-md border-b-[3px] border-on-background pb-sm sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-xs font-label-mono text-label-mono text-primary">
                            MARKETPLACE DIRECTORY
                        </p>
                        <SectionHeading className="normal-case">
                            All stores
                        </SectionHeading>
                    </div>
                    <Badge className="border-[2px] border-on-background bg-secondary-fixed px-xs py-1 text-on-secondary-fixed">
                        {stores.length} total
                    </Badge>
                </div>

                <div className="overflow-x-auto border-[3px] border-on-background bg-surface hard-shadow">
                    {stores.length === 0 ? (
                        <div className="flex flex-col items-center gap-sm p-xl text-center">
                            <span
                                aria-hidden="true"
                                className="material-symbols-outlined text-[48px] text-primary"
                            >
                                storefront
                            </span>
                            <p className="font-headline-md text-headline-md">
                                No stores yet
                            </p>
                            <p className="max-w-md text-on-surface-variant">
                                Stores created by providers will appear here.
                            </p>
                        </div>
                    ) : (
                        <table className="w-full min-w-[720px] border-collapse text-left">
                            <thead className="border-b-[3px] border-on-background bg-on-background font-label-mono text-label-mono tracking-wider text-on-primary uppercase">
                                <tr>
                                    <th className="p-sm font-normal">Owner</th>
                                    <th className="p-sm font-normal">Store</th>
                                    <th className="p-sm font-normal">
                                        Subdomain
                                    </th>
                                    <th className="p-sm text-right font-normal">
                                        Created
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {stores.map((store) => (
                                    <tr
                                        key={store.id}
                                        className="border-b-[2px] border-on-background last:border-b-0"
                                    >
                                        <td className="p-sm align-top">
                                            <p className="font-headline-md text-headline-md">
                                                {store.owner.name}
                                            </p>
                                            <p className="text-sm text-on-surface-variant">
                                                {store.owner.email}
                                            </p>
                                        </td>
                                        <td className="p-sm align-top font-headline-md text-headline-md">
                                            {store.title}
                                        </td>
                                        <td className="p-sm align-top">
                                            <Badge className="border-[2px] border-on-background bg-surface-container-low px-xs py-1 text-on-surface-variant">
                                                /{store.subdomain}
                                            </Badge>
                                        </td>
                                        <td className="p-sm text-right align-top font-label-mono text-label-mono text-on-surface-variant">
                                            <time dateTime={store.createdAt}>
                                                {formatDate(store.createdAt)}
                                            </time>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </section>

            <section className="flex flex-col gap-md">
                <div className="border-b-[3px] border-on-background pb-sm">
                    <p className="mb-xs font-label-mono text-label-mono text-primary">
                        GLOBAL TOOLS
                    </p>
                    <SectionHeading className="normal-case">
                        Administration
                    </SectionHeading>
                </div>
                <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
                    <Link
                        href={CategoryController.index.url()}
                        className="flex flex-col gap-sm border-[3px] border-on-background bg-surface p-md hard-shadow transition-colors hover:bg-primary-fixed"
                    >
                        <span className="material-symbols-outlined text-primary">
                            category
                        </span>
                        <span className="font-headline-md text-headline-md">
                            Categories
                        </span>
                        <span className="text-on-surface-variant">
                            Manage the taxonomy for digital products.
                        </span>
                    </Link>
                    <Link
                        href={PlatformSettingController.edit.url()}
                        className="flex flex-col gap-sm border-[3px] border-on-background bg-surface p-md hard-shadow transition-colors hover:bg-primary-fixed"
                    >
                        <span className="material-symbols-outlined text-primary">
                            tune
                        </span>
                        <span className="font-headline-md text-headline-md">
                            Commission
                        </span>
                        <span className="text-on-surface-variant">
                            Configure the global marketplace commission.
                        </span>
                    </Link>
                    <div className="flex flex-col gap-sm border-[3px] border-dashed border-on-background bg-surface-container p-md text-on-surface-variant">
                        <span className="material-symbols-outlined text-tertiary">
                            rate_review
                        </span>
                        <span className="font-headline-md text-headline-md text-on-surface">
                            Reviews
                        </span>
                        <span>
                            Moderation will be available when reviews are
                            implemented.
                        </span>
                        <Badge className="w-fit border-[2px] border-on-background bg-tertiary-fixed px-xs py-1 text-on-tertiary-fixed">
                            COMING SOON
                        </Badge>
                    </div>
                </div>
            </section>
        </div>
    );
}
