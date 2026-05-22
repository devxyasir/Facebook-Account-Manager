const t = {
  INVALID_REQUEST_SOURCE: 'ERR_INVALID_REQUEST_SOURCE',
  MISSING_ACTION: 'ERR_MISSING_ACTION',
  UNKNOWN_COMMAND: 'ERR_UNKNOWN_COMMAND',
  LOGIN_REQUIRED: 'ERR_LOGIN_REQUIRED',
  INIT_DATA_FAILED: 'ERR_INIT_DATA_FAILED',
  GENERAL_ERROR: 'ERR_GENERAL_ERROR'
}
let e,
  o = [],
  r = !1
const a = () => {
    ;(e = chrome.runtime.id),
      (o = chrome.runtime
        .getManifest()
        .externally_connectable.matches.map(t => new URL(t).hostname)),
      chrome.action.onClicked.addListener(() => w(!0)),
      chrome.runtime.onMessageExternal.addListener(n)
  },
  c = async (e, r) => {
    const a = new URL(r.url).hostname
    if (!o.includes(a)) throw new Error(t.INVALID_REQUEST_SOURCE)
    if (!e.action) throw new Error(t.MISSING_ACTION)
  },
  n = async (e, o, r) => {
    try {
      switch ((await c(e, o), await w(!1), await h(), e.action)) {
        case 'fetchUserInfo':
          return r(await i())
        case 'graphqlRequest':
          return r(await l(e.request))
        case 'fetchFollowingCollectionInit':
          return r(await s())
        default:
          throw new Error(t.UNKNOWN_COMMAND)
      }
    } catch (e) {
      r({ error: e.message || t.GENERAL_ERROR })
    }
    return !0
  },
  i = async () => {
    try {
      const e = await fetch(
        'https://www.facebook.com/policies_center/commerce/services'
      )
      if (!e.ok) throw new Error(t.INIT_DATA_FAILED)
      const o = await e.text(),
        r = o.match(/DTSGInitData",\[\],\{"token":"(.*?)"/),
        a = o.match(/"USER_ID":"(.*?)"/),
        c = o.match(/"NAME":"(.*?)"/)
      if (r && a && c) {
        const t = {
          dt: r[1],
          id: a[1],
          name: decodeURIComponent(JSON.parse(`"${c[1]}"`))
        }
        return await chrome.storage.local.set(t), t
      }
      throw new Error(t.INIT_DATA_FAILED)
    } catch (t) {
      throw t
    }
  },
  s = async () => {
    try {
      const { id: e, dt: o } = await chrome.storage.local.get(['id', 'dt'])
      if (!e || !o) throw new Error('Missing userId or fbDtsg in storage')
      const r = await fetch(`https://www.facebook.com/${e}/following`, {
        headers: { Accept: 'text/html' }
      })
      if (!r.ok) throw new Error(t.INIT_DATA_FAILED)
      const a = await r.text(),
        c =
          /<script[^>]*type="application\/json"[^>]*>\s*({[\s\S]*?})\s*<\/script>/g
      let n = null
      const i = t => {
        if (n || 'object' != typeof t || null === t) return
        const e = t.collection
        if (e?.id && 'number' == typeof e.items?.count)
          n = { id: e.id, count: e.items.count, name: e.name || null }
        else if (Array.isArray(t)) {
          for (const e of t) if ((i(e), n)) return
        } else for (const e in t) if ((i(t[e]), n)) return
      }
      let s
      for (; null !== (s = c.exec(a)) && !n; )
        try {
          const t = JSON.parse(s[1])
          i(t)
        } catch {}
      if (n) {
        const t = { id: n.id, count: n.count, name: n.name }
        return await chrome.storage.local.set({ fc: t }), t
      }
      throw new Error(t.INIT_DATA_FAILED)
    } catch (t) {
      throw t
    }
  },
  l = async t => {
    const {
      id: e,
      dt: o,
      fc: r
    } = await chrome.storage.local.get(['id', 'dt', 'fc'])
    if (!e || !o) throw new Error('Missing userId or fbDtsg in storage')
    const a = t.options.bodyTemplate
        .replace(/USER_ID/g, encodeURIComponent(e))
        .replace('FB_DTSG', encodeURIComponent(o))
        .replace('FOLLOWING_COLLECTION_ID', encodeURIComponent(r.id)),
      c = { ...t.options, body: a, credentials: 'include' }
    try {
      const e = await fetch(t.url, c)
      return await e.json()
    } catch (t) {
      throw t
    }
  },
  w = async (t = !0) => {
    try {
      const e = await I()
      e
        ? (await chrome.storage.local.set({ c_user: e }),
          (r = !0),
          t && chrome.tabs.create({ url: 'https://koptan.com/' }))
        : t &&
          (chrome.tabs.create({ url: 'https://www.facebook.com' }),
          chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icon.png',
            title: 'Facebook Login',
            message: 'Please login to Facebook to continue.'
          }))
    } catch (t) {
      throw t
    }
  },
  h = async () => {
    ;(await I()) !== (await chrome.storage.local.get('id')).id &&
      (await i(), await s())
    const t = (await chrome.storage.local.get('fc')).fc
    ;(t && t.id) || (await s())
  },
  I = () =>
    new Promise(t => {
      chrome.cookies.get({ url: 'https://facebook.com', name: 'c_user' }, e => {
        t(e ? e.value : null)
      })
    })
a()
