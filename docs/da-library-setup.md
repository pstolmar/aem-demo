# DA Library Setup

Follow these steps to enable the DA Block Library and AEM asset browsing for this project.

## 1. Create the blocks library sheet

1. Go to `https://da.live/sheet#/pstolmar/aem-demo/.da/library/blocks`
2. Create a sheet with two columns: `name` and `path`
3. Add one row per block using the absolute `content.da.live` paths below:

| name | path |
|------|------|
| Cards | https://content.da.live/pstolmar/aem-demo/tools/library/blocks/cards |
| Columns | https://content.da.live/pstolmar/aem-demo/tools/library/blocks/columns |
| Hero | https://content.da.live/pstolmar/aem-demo/tools/library/blocks/hero |
| Chart 2D | https://content.da.live/pstolmar/aem-demo/tools/library/blocks/chart-2d |
| Chart 3D | https://content.da.live/pstolmar/aem-demo/tools/library/blocks/chart-3d |
| Chart Animated | https://content.da.live/pstolmar/aem-demo/tools/library/blocks/chart-animated |
| Globe | https://content.da.live/pstolmar/aem-demo/tools/library/blocks/globe |
| Pokemon Map | https://content.da.live/pstolmar/aem-demo/tools/library/blocks/pokemon-map |

Note: paths have no `.html` extension in DA.

## 2. Register the library in DA config

1. Go to `https://da.live/sheet#/pstolmar/aem-demo/.da/config`
2. Add (or update) the key `library-blocks` with the value:
   ```
   https://content.da.live/pstolmar/aem-demo/.da/library/blocks
   ```

## 3. Enable AEM RDE asset browsing

This requires changes outside the repository — in AEM Cloud Manager and DA org config.

### AEM Cloud Manager

1. Log in to Cloud Manager and navigate to the environment `author-p138879-e1741192.adobeaemcloud.com`
2. Go to **Environments > Environment Variables**
3. Add the variable: `ADOBE_PROVIDED_CLIENT_ID` = `darkalley`
4. Save and allow instances to restart

### DA org config

1. Go to `https://da.live/config#/pstolmar/`
2. Set `aem.repositoryId` = `author-p138879-e1741192.adobeaemcloud.com`
3. Optionally set `aem.assets.image.type` = `link` (stores links rather than copying assets into DA)
