"use client";

import { useActionState } from "react";
import { Loader2, Mail, User } from "lucide-react";
import { sendContactMessage, type ContactState } from "@/app/contact/actions";
import { Bubble } from "@/components/manga/bubble";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const initialState: ContactState = { status: "idle", message: "" };

const fieldClasses =
  "w-full rounded-xs border-2 border-foreground bg-input px-4 py-3.5 pr-11 text-foreground placeholder:text-foreground/45 transition-shadow focus:shadow-ink-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Label({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block mb-2 font-poppins text-xs font-semibold uppercase tracking-wider text-foreground/75"
    >
      {children}
    </label>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState
  );
  const fields = state.fields;

  return (
    <Card>
      <form action={formAction} className="font-poppins">
        {/* Honeypot — invisible to people, tempting to bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="name">Full name</Label>
            <div className="relative">
              <input
                id="name"
                name="name"
                defaultValue={fields?.name}
                type="text"
                required
                placeholder="Your name"
                className={fieldClasses}
              />
              <User className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
            </div>
          </div>

          <div>
            <Label htmlFor="email">Email address</Label>
            <div className="relative">
              <input
                id="email"
                name="email"
                defaultValue={fields?.email}
                type="email"
                required
                placeholder="you@company.com"
                className={fieldClasses}
              />
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
            </div>
          </div>
        </div>

        <div className="mt-5">
          <Label htmlFor="subject">Subject</Label>
          <input
            id="subject"
            name="subject"
                defaultValue={fields?.subject}
            type="text"
            required
            placeholder="What's this about?"
            className={fieldClasses}
          />
        </div>

        <div className="mt-5">
          <Label htmlFor="message">Your message</Label>
          <textarea
            id="message"
            name="message"
                defaultValue={fields?.message}
            required
            rows={5}
            placeholder="Tell me about the project, the timeline, and what success looks like."
            className={`${fieldClasses} resize-y pr-4`}
          />
        </div>

        <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
          <Button type="submit" disabled={pending}>
            {pending ? "Sending…" : "Send message"}
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Mail className="h-4 w-4" />
            )}
          </Button>

          <div aria-live="polite">
            {state.status === "idle" ? (
              <p className="text-xs text-foreground/60">
                I read every message and reply within a day.
              </p>
            ) : (
              <Bubble tail="left" className="sm:ml-3">
                <p className={state.status === "error" ? "text-sm text-danger" : "text-sm text-success"}>
                  {state.message}
                </p>
              </Bubble>
            )}
          </div>
        </div>
      </form>
    </Card>
  );
}
