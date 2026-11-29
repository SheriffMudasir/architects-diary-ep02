# Explainer studio project

Made with Isometric Explainer Studio. Your agent drives it; the commands are:

```bash
npm run setup -- …            # choose providers (see the skill's reference/onboarding.md)
npm run doctor                # check tools, keys, network
npm run sfx                   # synthesize sound effects (once)
npm run new-episode -- ep01 "Title"
npm run media -- ep01 search "query"   ·   npm run media -- ep01 get <provider:id> <name>
npm run stills -- ep01 /tmp/s beats    # preview frames
npm run voice -- ep01  ·  npm run check-voice -- ep01  ·  npm run music -- ep01
npm run render -- ep01        # out/ep01.mp4
npm run dev                   # Remotion Studio
```
API keys go in `.env` only.
