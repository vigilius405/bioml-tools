export const AVAILABLE_NODES = [
    // IO Nodes
    {
        id: 'load-csv',
        type: 'baseNode',
        category: 'io',
        label: 'Load CSV',
        data: {
            label: 'Load CSV',
            category: 'io',
            inputs: [],
            outputs: [{ id: 'out-df', label: 'DataFrame', dataType: 'dataframe' }],
            params: [
                { id: 'path', label: 'File Path', type: 'text', value: 'data/sample.csv' }
            ]
        }
    },
    {
        id: 'export-json',
        type: 'baseNode',
        category: 'io',
        label: 'Export JSON',
        data: {
            label: 'Export JSON',
            category: 'io',
            inputs: [{ id: 'in-df', label: 'Data', dataType: 'dataframe' }],
            outputs: [],
            params: [
                { id: 'path', label: 'Output Path', type: 'text', value: 'output.json' }
            ]
        }
    },

    // Analysis Nodes
    {
        id: 'filter-rows',
        type: 'baseNode',
        category: 'analysis',
        label: 'Filter Rows',
        data: {
            label: 'Filter Rows',
            category: 'analysis',
            inputs: [{ id: 'in-df', label: 'Input DF', dataType: 'dataframe' }],
            outputs: [{ id: 'out-df', label: 'Filtered', dataType: 'dataframe' }],
            params: [
                { id: 'col', label: 'Column', type: 'text', value: 'p_value' },
                { id: 'op', label: 'Operator', type: 'select', options: ['<', '>', '=', '!='], value: '<' },
                { id: 'val', label: 'Value', type: 'text', value: '0.05' }
            ]
        }
    },
    {
        id: 'pca',
        type: 'baseNode',
        category: 'analysis',
        label: 'PCA Analysis',
        data: {
            label: 'PCA Analysis',
            category: 'analysis',
            inputs: [{ id: 'in-df', label: 'Input DF', dataType: 'dataframe' }],
            outputs: [
                { id: 'out-tensor', label: 'Components', dataType: 'tensor' },
                { id: 'out-df', label: 'Transformed', dataType: 'dataframe' }
            ],
            params: [
                { id: 'n_comp', label: 'Components', type: 'text', value: '2' }
            ]
        }
    },

    // Models
    {
        id: 'train-rf',
        type: 'baseNode',
        category: 'model',
        label: 'Train Random Forest',
        data: {
            label: 'Train RF',
            category: 'model',
            inputs: [
                { id: 'X', label: 'Features', dataType: 'dataframe' },
                { id: 'y', label: 'Target', dataType: 'dataframe' }
            ],
            outputs: [{ id: 'model', label: 'Model', dataType: 'model' }],
            params: [
                { id: 'trees', label: 'N Trees', type: 'text', value: '100' }
            ]
        }
    },

    // Plots
    {
        id: 'scatter-plot',
        type: 'baseNode',
        category: 'plot',
        label: 'Scatter Plot',
        data: {
            label: 'Scatter Plot',
            category: 'plot',
            inputs: [{ id: 'data', label: 'Data', dataType: 'dataframe' }],
            outputs: [{ id: 'plot', label: 'Plot', dataType: 'plot' }],
            params: [
                { id: 'x', label: 'X Axis', type: 'text', value: 'UMAP1' },
                { id: 'y', label: 'Y Axis', type: 'text', value: 'UMAP2' }
            ]
        }
    }
];
