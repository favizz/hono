/**
 * Handler for Service Worker
 * @module
 */

import type { Hono } from 'hono'
import type { Env, Schema } from 'hono/types'
import type { FetchEvent } from './types'

type Handler = (evt: FetchEvent) => void
export type HandleOptions = {
  fetch?: typeof fetch
}

/**
 * Adapter for Service Worker
 */
export const handle = <E extends Env, S extends Schema, BasePath extends string>(
  app: Hono<E, S, BasePath>,
  {
    // To use `fetch` on a Service Worker correctly, bind it to `globalThis`.
    fetch: optsFetch = globalThis.fetch.bind(globalThis),
  }: HandleOptions = {}
): Handler => {
  return (evt) => {
    evt.respondWith(
      (async () => {
        // @ts-expect-error Passing FetchEvent but app.fetch expects ExecutionContext
        const res = await app.fetch(evt.request, {}, evt)
        if (optsFetch && res.status === 404) {
          return await optsFetch(evt.request)
        }
        return res
      })()
    )
  }
}
