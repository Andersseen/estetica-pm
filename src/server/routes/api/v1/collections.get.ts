import { describeCollections } from '@forge-cms/runtime';
import { defineEventHandler } from 'h3';
import { getRuntime } from '../../../forge/runtime';

export default defineEventHandler(async (event) => {
  const runtime = await getRuntime(event);
  return { data: describeCollections(runtime.getCollections()) };
});
