import { Form, Head, Link } from '@inertiajs/react';

import CategoryController from '@/actions/App/Http/Controllers/Admin/CategoryController';
import { Badge } from '@/components/marketplace/badge';
import { IconButton } from '@/components/marketplace/icon-button';
import { SectionHeading } from '@/components/marketplace/section-heading';
import type { CategorySummary } from '@/types/category';

export default function CategoriesIndex({
    categories,
}: {
    categories: CategorySummary[];
}) {
    return (
        <>
            <Head title="Categories" />

            <div className="flex flex-col gap-xl">
                <header className="flex flex-col items-start justify-between gap-md sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-xs font-label-mono text-label-mono text-primary">
                            PLATFORM ADMIN
                        </p>
                        <SectionHeading className="normal-case">
                            Categories
                        </SectionHeading>
                        <p className="mt-xs max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
                            Manage the taxonomy sellers will use to organize
                            their digital products.
                        </p>
                    </div>
                    <Link
                        href={CategoryController.create.url()}
                        className="flex items-center gap-xs border-[3px] border-on-background bg-primary px-md py-sm font-headline-md text-headline-md text-on-primary hard-shadow"
                    >
                        <span
                            aria-hidden="true"
                            className="material-symbols-outlined"
                        >
                            add
                        </span>
                        Add Category
                    </Link>
                </header>

                <section>
                    <div className="mb-md flex items-end justify-between border-b-[3px] border-on-background pb-sm">
                        <SectionHeading className="normal-case">
                            All Categories
                        </SectionHeading>
                        <Badge className="border-[2px] border-on-background bg-secondary-fixed px-xs py-1 text-on-secondary-fixed">
                            {categories.length} total
                        </Badge>
                    </div>

                    <div className="overflow-hidden border-[3px] border-on-background bg-surface hard-shadow">
                        {categories.length === 0 ? (
                            <div className="flex flex-col items-center gap-sm p-xl text-center">
                                <span
                                    aria-hidden="true"
                                    className="material-symbols-outlined text-[48px] text-primary"
                                >
                                    category
                                </span>
                                <p className="font-headline-md text-headline-md">
                                    No categories yet
                                </p>
                                <p className="max-w-md text-on-surface-variant">
                                    Create the first category so sellers can
                                    classify their products.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="hidden grid-cols-12 gap-sm border-b-[3px] border-on-background bg-on-background p-sm font-label-mono text-label-mono tracking-wider text-on-primary uppercase sm:grid">
                                    <div className="col-span-5">Name</div>
                                    <div className="col-span-5">Slug</div>
                                    <div className="col-span-2 text-right">
                                        Actions
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    {categories.map((category) => (
                                        <div
                                            key={category.id}
                                            className="grid grid-cols-12 items-center gap-sm border-b-[2px] border-on-background p-sm last:border-b-0 sm:p-md"
                                        >
                                            <div className="col-span-8 min-w-0 sm:col-span-5">
                                                <p className="truncate font-headline-md text-headline-md">
                                                    {category.name}
                                                </p>
                                                <p className="truncate font-label-mono text-label-mono text-on-surface-variant sm:hidden">
                                                    /{category.slug}
                                                </p>
                                            </div>
                                            <div className="col-span-4 hidden min-w-0 sm:col-span-5 sm:block">
                                                <Badge className="border-[2px] border-on-background bg-surface-container-low px-xs py-1 text-on-surface-variant">
                                                    /{category.slug}
                                                </Badge>
                                            </div>
                                            <div className="col-span-4 flex justify-end gap-xs sm:col-span-2">
                                                <Link
                                                    href={CategoryController.edit.url(
                                                        category.id,
                                                    )}
                                                    aria-label={`Edit ${category.name}`}
                                                    className="flex h-8 w-8 items-center justify-center border-[2px] border-on-background bg-surface text-on-surface transition-colors hover:bg-primary hover:text-on-primary"
                                                >
                                                    <span
                                                        aria-hidden="true"
                                                        className="material-symbols-outlined text-[20px]"
                                                    >
                                                        edit
                                                    </span>
                                                </Link>
                                                <Form
                                                    {...CategoryController.destroy.form(
                                                        category.id,
                                                    )}
                                                    options={{
                                                        preserveScroll: true,
                                                    }}
                                                >
                                                    {({ processing }) => (
                                                        <IconButton
                                                            aria-label={`Delete ${category.name}`}
                                                            disabled={
                                                                processing
                                                            }
                                                            type="submit"
                                                            variant="compact"
                                                            className="bg-surface text-on-surface hover:bg-error hover:text-on-error"
                                                        >
                                                            <span
                                                                aria-hidden="true"
                                                                className="material-symbols-outlined text-[20px]"
                                                            >
                                                                delete
                                                            </span>
                                                        </IconButton>
                                                    )}
                                                </Form>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </section>
            </div>
        </>
    );
}
