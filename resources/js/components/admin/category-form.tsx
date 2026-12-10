import { Form, Link } from '@inertiajs/react';

import CategoryController from '@/actions/App/Http/Controllers/Admin/CategoryController';
import { Button } from '@/components/marketplace/button';
import type { CategorySummary } from '@/types/category';

type CategoryFormProps = {
    category?: CategorySummary;
};

function CategoryForm({ category }: CategoryFormProps) {
    const form = category
        ? CategoryController.update.form(category.id)
        : CategoryController.store.form();

    return (
        <Form
            {...form}
            options={{ preserveScroll: true }}
            className="space-y-6"
        >
            {({ errors, processing }) => (
                <>
                    <Field
                        error={errors.name}
                        id="name"
                        label="Category name"
                        name="name"
                        defaultValue={category?.name ?? ''}
                        placeholder="UI Kits"
                        required
                    />

                    <Field
                        error={errors.slug}
                        id="slug"
                        label="Slug"
                        name="slug"
                        defaultValue={category?.slug ?? ''}
                        placeholder="ui-kits"
                        required
                    />

                    <p className="-mt-sm text-sm text-on-surface-variant">
                        Use lowercase letters, numbers, hyphens, or underscores
                        for the permanent identifier.
                    </p>

                    <div className="flex flex-wrap items-center gap-sm pt-xs">
                        <Button
                            disabled={processing}
                            type="submit"
                            className="px-md py-sm font-headline-md text-headline-md"
                        >
                            {processing
                                ? 'Saving...'
                                : category
                                  ? 'Save Changes'
                                  : 'Create Category'}
                        </Button>
                        <Link
                            href={CategoryController.index.url()}
                            className="border-[3px] border-on-background bg-surface px-md py-sm font-label-mono text-label-mono hard-shadow-sm transition-colors hover:bg-secondary-fixed"
                        >
                            Cancel
                        </Link>
                    </div>
                </>
            )}
        </Form>
    );
}

function Field({
    defaultValue,
    error,
    id,
    label,
    name,
    placeholder,
    required,
}: {
    defaultValue?: string;
    error?: string;
    id: string;
    label: string;
    name: string;
    placeholder: string;
    required?: boolean;
}) {
    return (
        <div className="flex flex-col gap-xs">
            <label
                htmlFor={id}
                className="font-label-mono text-label-mono font-bold uppercase"
            >
                {label}
            </label>
            <input
                id={id}
                name={name}
                defaultValue={defaultValue}
                placeholder={placeholder}
                required={required}
                className="border-[3px] border-on-background bg-surface px-sm py-xs outline-none placeholder:text-on-surface-variant/70 focus:bg-primary-fixed focus:ring-0"
            />
            {error && <p className="text-sm text-error">{error}</p>}
        </div>
    );
}

export { CategoryForm };
