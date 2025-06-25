import '@testing-library/jest-dom';
import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { cleanup } from '@testing-library/react';
import { TextEncoder, TextDecoder } from 'util';

(global as any).TextEncoder = TextEncoder;
(global as any).TextDecoder = TextDecoder;

window.alert = jest.fn();

afterEach(() => {cleanup();});
