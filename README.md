# FastApply Technical Exercise

A NestJS project, scaffolded and ready to run. Nothing is implemented.

## Setup (do this before the session)

```bash
npm install
cp .env.example .env
# paste the API key we send you into .env
npm run start:dev
```

Confirm the server starts and you can reach `POST /tailor`. It will throw
"Not implemented" — that is expected.

**Please do this before we meet.** We don't want to spend the session on npm.

## The task

Implement `TailorService.tailorResume()` and whatever else it needs.

`POST /tailor` receives:

```json
{
  "resumeText": "...",
  "jobDescription": "..."
}
```

It should call the model and return the tailored resume as **structured data**,
not a blob of text. The shape is your call, but we should be able to see which
sections changed.

Sample input is in `sample-data/`. Use it.

## Requirements

1. **Validate the model output before returning it.** Define the shape you
   expect and check the response against it. Nothing unvalidated reaches the
   caller.

2. **Handle unparseable output.** If the model returns something you can't
   use, the endpoint must not throw an unhandled error at the client.

3. **Nothing invented.** The tailored resume must not contain employers,
   dates, titles or qualifications that aren't in the input resume. Think
   about how you'd enforce that, not just ask for it.

## Notes

- Use whatever model you like. `gpt-4o-mini` is fine and cheap.
- Use your normal tools, Copilot or Cursor included. We'd just like you to
  talk through what you're doing as you go.
- Don't worry about auth, persistence, or a frontend. None of that is being
  assessed.
- Working code matters less than how you handle things going wrong.

## Structure

```
src/
  main.ts
  app.module.ts
  tailor/
    tailor.module.ts
    tailor.controller.ts
    tailor.service.ts        <- start here
    dto/
      tailor-request.dto.ts
sample-data/
  resume.txt
  job-description.txt
```
