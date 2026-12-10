import { Form } from '@inertiajs/react';

import PlatformSettingController from '@/actions/App/Http/Controllers/Admin/PlatformSettingController';
import { Button } from '@/components/marketplace/button';
import { NumberInput } from '@/components/marketplace/input';
import type { PlatformSettingSummary } from '@/types/platform-setting';

function PlatformSettingForm({
    platformSetting,
}: {
    platformSetting: PlatformSettingSummary;
}) {
    return (
        <Form
            {...PlatformSettingController.update.form()}
            options={{ preserveScroll: true }}
            className="flex w-full flex-col gap-md"
        >
            {({ errors, processing }) => (
                <>
                    <div className="flex flex-col gap-xs">
                        <label
                            htmlFor="commission_percentage"
                            className="font-label-mono text-label-mono font-bold uppercase"
                        >
                            Global commission
                        </label>
                        <div className="flex w-[24rem] max-w-full self-stretch border-[3px] border-on-background bg-surface focus-within:bg-primary-fixed">
                            <NumberInput
                                id="commission_percentage"
                                name="commission_percentage"
                                min="0"
                                max="100"
                                step="0.01"
                                defaultValue={
                                    platformSetting.commissionPercentage
                                }
                                required
                                className="min-w-0 flex-1 border-0 bg-transparent px-sm py-xs outline-none focus:border-0"
                            />
                            <span className="flex items-center border-l-[3px] border-on-background px-sm font-headline-md text-headline-md">
                                %
                            </span>
                        </div>
                        <p className="text-sm text-on-surface-variant">
                            Applied globally to future marketplace sales.
                        </p>
                        {errors.commission_percentage && (
                            <p className="text-sm text-error">
                                {errors.commission_percentage}
                            </p>
                        )}
                    </div>

                    <div className="pt-xs">
                        <Button
                            disabled={processing}
                            type="submit"
                            className="px-md py-sm font-headline-md text-headline-md"
                        >
                            {processing ? 'Saving...' : 'Save Settings'}
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}

export { PlatformSettingForm };
