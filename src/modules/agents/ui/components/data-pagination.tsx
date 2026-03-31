import { Button } from "@/components/ui/button";

interface Props {
  page: number;
  totalpages: number;
  onPageChange: (page: number) => void;
}

export const DataPagination = ({ page, totalpages, onPageChange }: Props) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex-1 text-sm text-muted-foreground">
        page {page} of {totalpages || 1}
      </div>
      <div className="flex items-center justify-end space-x-2 p-y-4">
        <Button
          disabled={page === 1}
          variant="outline"
          onClick={() => onPageChange(Math.max(page - 1, 1))}
        >
          Previous
        </Button>
        <Button
          disabled={page === totalpages || totalpages === 0}
          variant="outline"
          onClick={() => onPageChange(Math.min(page + 1, totalpages))}
        >
          Next
        </Button>
      </div>
    </div>
  );
};
