import { Head, Link } from '@inertiajs/react';

import CategoryController from '@/actions/App/Http/Controllers/Admin/CategoryController';
import { CategoryForm } from '@/components/admin/category-form';
import { SectionHeading } from '@/components/marketplace/section-heading';
import type { CategorySummary } from '@/types/category';

export default function EditCategory({
    category,
}: {
    category: CategorySummary;
}) {
    return (
        <>
            <Head title="Edit category" />

            <div className="mx-auto max-w-3xl">
                <header className="mb-lg">
                    <p className="mb-xs font-label-mono text-label-mono text-primary">
                        PLATFORM ADMIN / CATEGORIES
                    </p>
                    <div className="flex flex-wrap items-end justify-between gap-md">
                        <SectionHeading className="normal-case">
                            Edit category
                        </SectionHeading>
                        <Link
                            href={CategoryController.index.url()}
                            className="font-label-mono text-label-mono underline transition-colors hover:text-primary"
                        >
                            Back to categories
                        </Link>
                    </div>
                    <p className="mt-xs max-w-2xl text-on-surface-variant">
                        Update the category used across the marketplace.
                    </p>
                </header>

                <section className="border-[3px] border-on-background bg-surface p-md hard-shadow sm:p-lg">
                    <CategoryForm category={category} />
                </section>
            </div>
        </>
    );
}
