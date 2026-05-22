import { http, HttpResponse } from 'msw';
import { apiUrl } from '../config';

type FilterConfig = {
  paramName: string;
  field: string;
};

type FactoryOptions<T> = {
  basePath: string;
  db: () => T[];
  resourceName: string;
  idField?: keyof T & string;
  filters?: FilterConfig[];
  transform?: (item: T) => T;
  onCreate?: (body: Record<string, unknown>) => T;
  onPostCreate?: (item: T) => void;
};

export function createCrudHandlers<T extends { id: string }>({
  basePath,
  db,
  resourceName,
  filters = [],
  transform,
  onCreate,
  onPostCreate,
}: FactoryOptions<T>) {
  const fullPath = apiUrl(basePath);

  const handlers = [
    http.get(fullPath, ({ request }) => {
      const url = new URL(request.url);
      let items = db();

      for (const filter of filters) {
        const value = url.searchParams.get(filter.paramName);
        if (value) {
          items = items.filter(
            (item) =>
              String((item as Record<string, unknown>)[filter.field]) === value,
          );
        }
      }

      if (transform) {
        items = items.map(transform);
      }

      return HttpResponse.json(items);
    }),

    http.get(`${fullPath}/:id`, ({ params }) => {
      const { id } = params;
      const item = db().find((i) => i.id === id);
      if (!item) {
        return HttpResponse.json(
          {
            statusCode: 404,
            message: `${resourceName} not found`,
            error: 'Not Found',
          },
          { status: 404 },
        );
      }
      return HttpResponse.json(transform ? transform(item) : item);
    }),
  ];

  if (onCreate) {
    handlers.push(
      http.post(fullPath, async ({ request }) => {
        const body = (await request.json()) as Record<string, unknown>;
        const item = onCreate(body);
        if (onPostCreate) {
          onPostCreate(item);
        }
        return HttpResponse.json(transform ? transform(item) : item, {
          status: 201,
        });
      }),
    );
  }

  return handlers;
}
