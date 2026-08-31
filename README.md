# FastApply Technical Exercise

## Resume Tailoring Endpoint

**Format:** 45 minutes, live, screen shared
**Stack:** NestJS, TypeScript, OpenAI

---

## Before the session

Download the project, then:

```bash
npm install
cp .env.example .env
# paste the API key we sent you into .env
npm run start:dev
```

Confirm the server starts and that `POST /tailor` responds. It will throw
"Not implemented" — that is expected.

Please do this beforehand. We don't want to spend the session on npm.

---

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

Sample input is in `sample-data/`. Use it rather than writing your own.

---

## Requirements

These three are what we're actually looking at.

**1. Validate the model output before returning it.**
Define the shape you expect and check the response against it. Nothing
unvalidated reaches the caller.

**2. Handle unparseable output.**
If the model returns something you can't use, the endpoint must not throw an
unhandled error at the client. Decide what the caller should get instead.

**3. Nothing invented.**
The tailored resume must not contain employers, dates, titles or
qualifications that aren't in the input resume. Think about how you would
enforce that, not just ask the model for it.

Note that the sample resume and the sample job description are not a clean
match. That's deliberate.

---

## Notes

- Use whatever model you like. `gpt-4o-mini` is fine and cheap.
- Use your normal tools, Copilot or Cursor included. We'd just like you to
  talk through what you're doing as you go.
- No auth, no persistence, no frontend. None of that is being assessed.
- Don't optimise the prompt. We care about what happens around the call, not
  inside it.
- Working code matters less than how you handle things going wrong. If you
  run out of time, tell us what you'd do next.

---

## What we're assessing

- Whether you reach for validation without being reminded
- How you reason about failure modes you can't control
- How you handle a change of requirements mid-task
- Whether you can explain your decisions as you make them

We are not assessing typing speed, memorised syntax, or whether you finish.

---

## Project structure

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