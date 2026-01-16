// Import WebRTC from react-native-webrtc
import {
  RTCPeerConnection,
  RTCIceCandidate,
  RTCSessionDescription,
  MediaStream,
  MediaStreamTrack,
  mediaDevices,
  registerGlobals
} from '@livekit/react-native-webrtc';

// Register all WebRTC globals
registerGlobals();

// Polyfill WebRTC APIs for React Native
global.RTCPeerConnection = RTCPeerConnection;
global.RTCIceCandidate = RTCIceCandidate;
global.RTCSessionDescription = RTCSessionDescription;
global.MediaStream = MediaStream;
global.MediaStreamTrack = MediaStreamTrack;

// Polyfill navigator.mediaDevices
if (!global.navigator) {
  global.navigator = {};
}
global.navigator.mediaDevices = mediaDevices;
global.navigator.userAgent = 'ReactNative';

// Ensure Map and Set are available (they should be in RN but let's be explicit)
if (typeof global.Map === 'undefined') {
  global.Map = Map;
}
if (typeof global.Set === 'undefined') {
  global.Set = Set;
}
if (typeof global.WeakMap === 'undefined') {
  global.WeakMap = WeakMap;
}
if (typeof global.WeakSet === 'undefined') {
  global.WeakSet = WeakSet;
}

// URL Polyfill with mutable properties for React Native
// LiveKit client needs to modify URL properties which are read-only in RN's URL implementation
const NativeURL = global.URL;

class MutableURL {
  constructor(url, base) {
    const parsedURL = new NativeURL(url, base);
    
    // Copy all properties as writable
    this._href = parsedURL.href;
    this._protocol = parsedURL.protocol;
    this._host = parsedURL.host;
    this._hostname = parsedURL.hostname;
    this._port = parsedURL.port;
    this._pathname = parsedURL.pathname;
    this._search = parsedURL.search;
    this._hash = parsedURL.hash;
    this._origin = parsedURL.origin;
    this._username = parsedURL.username;
    this._password = parsedURL.password;
  }

  get href() { return this._href; }
  set href(value) { 
    const temp = new NativeURL(value);
    this._updateFromURL(temp);
  }

  get protocol() { return this._protocol; }
  set protocol(value) { 
    this._protocol = value;
    this._rebuildHref();
  }

  get host() { return this._host; }
  set host(value) { 
    this._host = value;
    const parts = value.split(':');
    this._hostname = parts[0];
    this._port = parts[1] || '';
    this._rebuildHref();
  }

  get hostname() { return this._hostname; }
  set hostname(value) { 
    this._hostname = value;
    this._rebuildHref();
  }

  get port() { return this._port; }
  set port(value) { 
    this._port = value;
    this._rebuildHref();
  }

  get pathname() { return this._pathname; }
  set pathname(value) { 
    this._pathname = value.startsWith('/') ? value : '/' + value;
    this._rebuildHref();
  }

  get search() { return this._search; }
  set search(value) { 
    this._search = value.startsWith('?') ? value : (value ? '?' + value : '');
    this._rebuildHref();
  }

  get hash() { return this._hash; }
  set hash(value) { 
    this._hash = value.startsWith('#') ? value : (value ? '#' + value : '');
    this._rebuildHref();
  }

  get origin() { return this._origin; }

  get username() { return this._username; }
  set username(value) { 
    this._username = value;
    this._rebuildHref();
  }

  get password() { return this._password; }
  set password(value) { 
    this._password = value;
    this._rebuildHref();
  }

  _rebuildHref() {
    let auth = '';
    if (this._username || this._password) {
      auth = this._username + (this._password ? ':' + this._password : '') + '@';
    }
    const port = this._port ? ':' + this._port : '';
    this._href = this._protocol + '//' + auth + this._hostname + port + this._pathname + this._search + this._hash;
    this._origin = this._protocol + '//' + this._hostname + port;
  }

  _updateFromURL(url) {
    this._href = url.href;
    this._protocol = url.protocol;
    this._host = url.host;
    this._hostname = url.hostname;
    this._port = url.port;
    this._pathname = url.pathname;
    this._search = url.search;
    this._hash = url.hash;
    this._origin = url.origin;
    this._username = url.username;
    this._password = url.password;
  }

  toString() {
    return this._href;
  }

  toJSON() {
    return this._href;
  }
}

// Replace global URL with mutable version
global.URL = MutableURL;

// Minimal EventTarget polyfill for React Native environment
// Adds a global `EventTarget` when not present (some web libs expect it)
if (typeof global.EventTarget === 'undefined') {
  class RNEventTarget {
    constructor() {
      this._listeners = {};
    }

    addEventListener(type, callback) {
      if (!this._listeners[type]) this._listeners[type] = new Set();
      this._listeners[type].add(callback);
    }

    removeEventListener(type, callback) {
      if (!this._listeners[type]) return;
      this._listeners[type].delete(callback);
    }

    dispatchEvent(event) {
      const type = event && event.type;
      if (!type || !this._listeners[type]) return false;
      for (const cb of Array.from(this._listeners[type])) {
        try {
          cb.call(this, event);
        } catch (e) {
          console.error('EventTarget listener error', e);
        }
      }
      return true;
    }
  }

  // Expose on global
  global.EventTarget = RNEventTarget;
}

// Minimal CustomEvent polyfill (React Native doesn't provide it by default)
if (typeof global.CustomEvent === 'undefined') {
  function CustomEvent(event, params) {
    params = params || { bubbles: false, cancelable: false, detail: null };
    const evt = { type: event, detail: params.detail, bubbles: params.bubbles, cancelable: params.cancelable };
    return evt;
  }
  global.CustomEvent = CustomEvent;
}

// Complete Headers polyfill for React Native
// LiveKit client depends on Headers with proper set/get methods
class HeadersPolyfill {
  constructor(init) {
    this._headers = new Map();
    
    // Initialize from input
    if (init) {
      if (init instanceof HeadersPolyfill) {
        init.forEach((value, key) => {
          this._headers.set(key.toLowerCase(), value);
        });
      } else if (typeof init === 'object' && init !== null) {
        if (typeof init.forEach === 'function') {
          // It's iterable (like another Headers instance)
          init.forEach((value, key) => {
            this._headers.set(key.toLowerCase(), value);
          });
        } else {
          // It's a plain object
          Object.keys(init).forEach(key => {
            this._headers.set(key.toLowerCase(), String(init[key]));
          });
        }
      }
    }
  }
  
  append(name, value) {
    const key = name.toLowerCase();
    const existing = this._headers.get(key);
    this._headers.set(key, existing ? `${existing}, ${value}` : String(value));
  }
  
  delete(name) {
    this._headers.delete(name.toLowerCase());
  }
  
  get(name) {
    return this._headers.get(name.toLowerCase()) || null;
  }
  
  has(name) {
    return this._headers.has(name.toLowerCase());
  }
  
  set(name, value) {
    this._headers.set(name.toLowerCase(), String(value));
  }
  
  forEach(callback, thisArg) {
    this._headers.forEach((value, key) => {
      callback.call(thisArg, value, key, this);
    });
  }
  
  keys() {
    return this._headers.keys();
  }
  
  values() {
    return this._headers.values();
  }
  
  entries() {
    return this._headers.entries();
  }
  
  [Symbol.iterator]() {
    return this._headers.entries();
  }
}

// Always replace Headers with our polyfill to ensure consistency
global.Headers = HeadersPolyfill;


