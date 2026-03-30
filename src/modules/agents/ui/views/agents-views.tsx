"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { LoadingState } from "@/components/loading-state";
import { ErrorState } from "@/components/error-state";
import { DataTable } from "./components/data-table";
import { columns } from "./components/columns";
import { EmptyState } from "@/components/empty-state";

export const AgentsView = () => {
    const trpc = useTRPC();
    const { data } = useSuspenseQuery(trpc.agents.getMany.queryOptions());

    return (
        <div className = "flex-1 pb-4 px-4 md:px-8 flex flex-col gap-y-4">
            <DataTable data = {data} columns = {columns} />
            {data.length === 0 && (
                <EmptyState
                title = "Cretae your first agent"
                description = "Get started by creating your first agent." />
            )}
        </div>    
    );
};

export const AgentsViewLoading = () => {
    return (
        <LoadingState title = "Loading Agents" description = "Please wait while we load the agents for you."/>
    );
};

export const AgentsViewError = () => {
    return (
        <ErrorState title = "Failed to Load Agents" description = "An error occurred while loading the agents. Please try again later."/>   
    );
};
