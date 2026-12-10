import { Head } from '@inertiajs/react';

import { PlatformSettingForm } from '@/components/admin/platform-setting-form';
import { Badge } from '@/components/marketplace/badge';
import { SectionHeading } from '@/components/marketplace/section-heading';
import type { PlatformSettingSummary } from '@/types/platform-setting';

export default function EditPlatformSettings({
    platformSetting,
}: {
    platformSetting: PlatformSettingSummary;
}) {
    return (
        <>
            <Head title="Platform Settings" />

            <div className="mx-auto max-w-3xl">
                <header className="mb-lg">
                    <p className="mb-xs font-label-mono text-label-mono text-primary">
                        PLATFORM ADMIN / SETTINGS
                    </p>
                    <div className="flex flex-wrap items-end justify-between gap-md">
                        <SectionHeading className="normal-case">
                            Platform settings
                        </SectionHeading>
                        <Badge className="border-[2px] border-on-background bg-secondary-fixed px-xs py-1 text-on-secondary-fixed">
                            GLOBAL CONFIG
                        </Badge>
                    </div>
                    <p className="mt-xs max-w-2xl text-on-surface-variant">
                        Configure the marketplace-wide commission used for
                        future sales.
                    </p>
                </header>

                <section className="border-[3px] border-on-background bg-surface p-md hard-shadow sm:p-lg">
                    <div className="mb-lg border-b-[3px] border-on-background pb-sm">
                        <p className="font-label-mono text-label-mono text-primary">
                            MARKETPLACE ECONOMICS
                        </p>
                        <h2 className="mt-xs font-headline-md text-headline-md">
                            Commission rate
                        </h2>
                    </div>
                    <PlatformSettingForm platformSetting={platformSetting} />
                </section>
            </div>
        </>
    );
}
