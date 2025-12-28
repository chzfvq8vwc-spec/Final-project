A custom Grafana panel plugin for visualizing flight pricing data across different states using an interactive bar chart with descriptive analysis.
It provides a bar chart visualization specifically designed for flight price data, with automatic data field detection,dynamic scaling, responsive layout,styling,calculations, reference line

# Prerequisites
Before installing the plugin, it's very important to have: Docker,Node.js(18 or 20),npm,Terminal

# Installation on MacOS

1. Create a folder on device
2. Install Docker
3. Open Terminal for creating a plugin and run:
3.1 npx @grafana/create-plugin@latest
3.1.1 Here choose panel plugin and wtite a name for your future plugin
3.2 cd name of plugin
3.3 npm install
3.4 npm run dev
3.5 in another window of Terminal run 'npm run server'

# Opening a panel in Grafana
1. Create a new dashboard in 'Dashboars' section
2. Click "Add panel" in your Grafana dashboard
3. Select the name of your plugin from the visualization dropdown
4. Select apropriate data source 
5. Set a query that returns state and price columns

# Data source

The plugin expects data in the following format:

Required Fields:
1. For label field there should be string field containing state/category names. It should contain "state" or be of this type
2. For value field there should be numeric field containing price values. It should contain "price" or be of this type 


# Data Requirements

- At least one data point (state/price pair)
- Numeric values for prices
- String values for state names

