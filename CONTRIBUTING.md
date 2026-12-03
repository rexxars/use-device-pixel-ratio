# Contributing

## Testing

The test suite runs in plain Node (server rendering, no DOM), in jsdom and in real browsers. Install the browsers once before running it:

```sh
npx playwright install chromium firefox webkit
```

`npm test` runs everything. Use `npm run test:node`, `npm run test:jsdom` or `npm run test:browser` to run a single environment.

## Changesets

Releases are driven by [changesets](https://github.com/changesets/changesets), not by commit messages. If your pull request changes anything under `src/`, add a changeset describing the change:

```sh
npm run changeset
```

Pick `patch`, `minor` or `major`, then write a sentence aimed at someone reading the changelog. Commit the generated file in `.changeset/` along with the rest of your changes.

Changes that don't affect the published package (docs, tests, CI, dev dependencies) don't need one. If a change touches `src/` but shouldn't trigger a release, run `npx changeset add --empty`.

## Releasing

Merging changesets to `main` makes the release workflow open a "Version Packages" pull request. Merging that pull request publishes to npm, pushes the git tag and creates the GitHub release.

Publishing uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers), and the trusted publisher on npm is tied to `.github/workflows/release.yml`. Don't rename that file without updating the npm setting to match.
