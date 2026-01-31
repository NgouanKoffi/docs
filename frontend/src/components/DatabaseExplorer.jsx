import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { NewButton } from './ui/new-button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { TreeView } from './ui/tree-view';
import { 
  Database, 
  Table, 
  RefreshCw,
  FileText,
  Hash
} from 'lucide-react';

const DatabaseExplorer = ({ 
  databases, 
  selectedDatabase, 
  selectedCollection, 
  onDatabaseSelect, 
  onCollectionSelect,
  onRefresh,
  isLoading = false
}) => {
  const [selectedTreeIds, setSelectedTreeIds] = useState([]);

  // Transform database data to TreeView format
  const treeData = useMemo(() => {
    return databases.map((database) => ({
      id: `db-${database.name}`,
      label: database.name,
      icon: <Database className="w-4 h-4 text-black" />,
      badge: (
        <Badge variant="outline" className="text-xs border-brand-secondary/20 text-brand-secondary font-body">
          {database.collections.length}
        </Badge>
      ),
      data: { type: 'database', database },
      children: database.collections.map((collection) => ({
        id: `col-${database.name}-${collection.name}`,
        label: collection.name,
        icon: <Table className="w-4 h-4 text-black" />,
        badge: (
          <Badge variant="outline" className="text-xs flex items-center space-x-1 border-brand-secondary/20 text-brand-secondary font-body">
            <FileText className="w-3 h-3" />
            <span>{collection.documentCount}</span>
          </Badge>
        ),
        data: { type: 'collection', database, collection },
      }))
    }));
  }, [databases]);

  // Get default expanded IDs (currently selected database)
  const defaultExpandedIds = useMemo(() => {
    if (selectedDatabase) {
      return [`db-${selectedDatabase.name}`];
    }
    return [];
  }, [selectedDatabase]);

  // Get selected IDs based on current selection
  const currentSelectedIds = useMemo(() => {
    const ids = [];
    if (selectedDatabase) {
      ids.push(`db-${selectedDatabase.name}`);
    }
    if (selectedCollection && selectedDatabase) {
      ids.push(`col-${selectedDatabase.name}-${selectedCollection.name}`);
    }
    return ids;
  }, [selectedDatabase, selectedCollection]);

  const handleNodeClick = (node) => {
    const { type, database, collection } = node.data;
    
    if (type === 'database') {
      onDatabaseSelect(database);
    } else if (type === 'collection') {
      // Select the database first if not already selected
      if (selectedDatabase?.name !== database.name) {
        onDatabaseSelect(database);
      }
      onCollectionSelect(collection);
    }
  };

  const handleSelectionChange = (selectedIds) => {
    setSelectedTreeIds(selectedIds);
  };

  return (
    <Card className="h-full border-0 border-r border-brand-secondary/10 rounded-none bg-brand-white/98">
      <CardHeader className="border-b border-brand-secondary/10 pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center space-x-2 font-body">
            <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#EBEBEB' }}>
              <Database className="w-4 h-4 text-black" />
            </div>
            <span className="text-brand-dark font-medium">Databases</span>
          </CardTitle>
          <NewButton 
            type="secondary" 
            size="small" 
            onClick={onRefresh}
            disabled={isLoading}
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </NewButton>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading && databases.length === 0 ? (
          <div className="p-4 text-center">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-black" />
            <p className="text-sm text-brand-secondary font-body">Loading databases...</p>
          </div>
        ) : databases.length === 0 ? (
          <div className="p-4 text-center">
            <Database className="w-8 h-8 mx-auto mb-2 text-black" />
            <p className="text-sm text-brand-secondary font-body">No databases found</p>
          </div>
        ) : (
          <ScrollArea className="h-[calc(100vh-200px)]">
            <div className="p-2 pt-0">
              <TreeView
                data={treeData}
                onNodeClick={handleNodeClick}
                defaultExpandedIds={defaultExpandedIds}
                selectedIds={currentSelectedIds}
                onSelectionChange={handleSelectionChange}
                showLines={true}
                showIcons={true}
                selectable={true}
                multiSelect={false}
                indent={16}
                animateExpand={true}
                className="border-0 bg-transparent rounded-none"
              />
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
};

export default DatabaseExplorer;