import { BrowserRouter } from "react-router-dom";
import type { ChildrenType } from "../@types";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Toaster } from "sonner";

const queryClient = new QueryClient();

const ProviderConf = ({ children }: ChildrenType) => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {children}
        <Toaster position="top-right" richColors />
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default ProviderConf;
