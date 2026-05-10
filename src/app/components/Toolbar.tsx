import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface ToolbarProps {
  searchPlaceholder?: string;
  onSearch?: (value: string) => void;
  showGroupBy?: boolean;
  showFilter?: boolean;
  showSort?: boolean;
}

export default function Toolbar({
  searchPlaceholder = 'Search...',
  onSearch,
  showGroupBy = true,
  showFilter = true,
  showSort = true,
}: ToolbarProps) {
  return (
    <div className="flex items-center gap-3 py-4">
      {/* Search Bar */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder={searchPlaceholder}
          className="pl-10 bg-muted border-none"
          style={{ borderRadius: 'var(--radius-pill)' }}
          onChange={(e) => onSearch?.(e.target.value)}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        {showGroupBy && (
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-border"
          >
            Group By
          </Button>
        )}
        {showFilter && (
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-border"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        )}
        {showSort && (
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-border"
          >
            <ArrowUpDown className="w-4 h-4 mr-2" />
            Sort
          </Button>
        )}
      </div>
    </div>
  );
}
