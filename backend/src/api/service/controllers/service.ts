/**
 * service controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::service.service', ({ strapi }) => ({
  async findOne(ctx) {
    const { id } = ctx.params;
    const { query } = ctx;

    // Check if the id is a slug (string) or numeric ID
    const isSlug = isNaN(Number(id));

    if (isSlug) {
      // If it's a slug, find by slug field
      const entity = await strapi.entityService.findMany('api::service.service', {
        ...query,
        filters: {
          ...((query?.filters as object) || {}),
          slug: id,
        },
        populate: query.populate || {},
      });

      if (!entity || entity.length === 0) {
        return ctx.notFound('Service not found');
      }

      return { data: entity[0] };
    } else {
      // If it's a numeric ID, use the default behavior
      return super.findOne(ctx);
    }
  },
}));
