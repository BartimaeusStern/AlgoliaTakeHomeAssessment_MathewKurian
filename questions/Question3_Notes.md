Common Solutions for Searchkit Issues

These are some common steps to check whether Searchkit has been implemented properly. If all these seem to be correct already, then we can look into your setup further.

1) Check your import statements. They should be like this,
* import Searchkit from 'searchkit';

If you're using Searchkit v3 or newer, import like this,
* import { SearchkitManager, SearchkitProvider } from 'searchkit';

2) Verify the package is installed by running
* npm list searchkit

3) Check your Parcel bundle configuration. It should be like this,
* import 'searchkit/dist/theme.css';