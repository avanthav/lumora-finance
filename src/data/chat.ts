import { site } from "@/data/site";
import type { ChatErrorCode } from "@/types/chat";

export const chatErrorMessages: Record<
  Exclude<ChatErrorCode, "invalid_request">,
  string
> = {
  rate_limited: `We are receiving a lot of messages. Please wait a minute and try again. If it is urgent, call ${site.hotline}.`,
  service_busy: `Our assistant is busy at the moment. Please try again shortly. If it is urgent, call ${site.hotline}.`,
  server_error: `Something went wrong on our side. Please try again, or call ${site.hotline}.`,
};
