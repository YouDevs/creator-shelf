export type PlatformDashboardStats = {
    users: number;
    stores: number;
};

export type PlatformStoreSummary = {
    id: number;
    owner: {
        name: string;
        email: string;
    };
    title: string;
    subdomain: string;
    createdAt: string;
};
