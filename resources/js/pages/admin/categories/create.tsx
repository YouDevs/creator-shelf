import { Head, Link } from '@inertiajs/react';

import CategoryController from '@/actions/App/Http/Controllers/Admin/CategoryController';
import { CategoryForm } from '@/components/admin/category-form';
import { SectionHeading } from '@/components/marketplace/section-heading';

export default function CreateCategory() {
    return (
        <>
            <Head title="Create category" />

            <div className="mx-auto max-w-3xl">
                <header className="mb-lg">
                    <p className="mb-xs font-label-mono text-label-mono text-primary">
                        PLATFORM ADMIN / CATEGORIES
                    </p>
                    <div className="flex flex-wrap items-end justify-between gap-md">
                        <SectionHeading className="normal-case">
                            Create category
                        </SectionHeading>
                        <Link
                            href={CategoryController.index.url()}
                            className="font-label-mono text-label-mono underline transition-colors hover:text-primary"
                        >
                            Back to categories
                        </Link>
                    </div>
                    <p className="mt-xs max-w-2xl text-on-surface-variant">
                        Add a category that sellers can use for their digital
                        products.
                    </p>
                </header>

                <section className="border-[3px] border-on-background bg-surface p-md hard-shadow sm:p-lg">
                    <CategoryForm />
                </section>
            </div>
        </>
    );
}
