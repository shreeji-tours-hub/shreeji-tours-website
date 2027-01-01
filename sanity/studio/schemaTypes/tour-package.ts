import {defineField, defineType} from 'sanity'

export const tourPackage = defineType({
  name: 'tourPackage',
  title: 'Tour Package',
  type: 'document',

  fields: [
    defineField({
      name: 'code',
      title: 'Package Code',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'title',
      title: 'Package Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'tour',
      title: 'Tour',
      type: 'reference',
      to: [{type: 'tour'}],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{type: 'string'}],
    }),

    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'durationInDays',
      title: 'Duration (In Days)',
      type: 'number',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'startDate',
      title: 'Trip Start Date',
      description: 'Optional. First day of the trip.',
      type: 'date',
    }),

    defineField({
      name: 'endDate',
      title: 'Trip End Date',
      description: 'Optional. Last day of the trip.',
      type: 'date',
      validation: (Rule) =>
        Rule.custom((endDate, context) => {
          const startDate = (context.document as {startDate?: string})?.startDate
          if (!endDate || !startDate) return true
          return endDate >= startDate || 'End date cannot be before the start date'
        }),
    }),

    defineField({
      name: 'pricing',
      title: 'Pricing Options (per person)',
      description: 'Optional. Add one entry per option, e.g. "Twin Sharing" or "Single Occupancy".',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'pricingOption',
          title: 'Pricing Option',
          fields: [
            defineField({
              name: 'label',
              title: 'Option Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'pricePerPerson',
              title: 'Price per Person',
              type: 'number',
              validation: (Rule) => Rule.required().min(0),
            }),
            defineField({
              name: 'currency',
              title: 'Currency',
              type: 'string',
              initialValue: 'INR',
              description: 'e.g. INR, USD, EUR',
            }),
            defineField({
              name: 'note',
              title: 'Note',
              type: 'string',
              description: 'Optional, e.g. "Includes airport transfers"',
            }),
          ],
          preview: {
            select: {
              label: 'label',
              price: 'pricePerPerson',
              currency: 'currency',
            },
            prepare({label, price, currency}) {
              return {
                title: label,
                subtitle: price != null ? `${currency || 'INR'} ${price} per person` : '',
              }
            },
          },
        },
      ],
    }),

    defineField({
      name: 'registrationLink',
      title: 'Registration Link',
      description: 'Optional. Google Form (or any sign-up link) for this trip.',
      type: 'url',
      validation: (Rule) =>
        Rule.uri({scheme: ['http', 'https']}),
    }),

    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: 'gallery',
      title: 'Gallery Images',
      description: 'Photos showcasing this tour. Shown in the gallery section of the tour page.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              description: 'Short description of the photo (used for accessibility and SEO).',
            }),
          ],
        },
      ],
      options: {
        layout: 'grid',
      },
    }),

    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
    }),

    defineField({
      name: 'overview',
      title: 'Overview',
      type: 'text',
      rows: 5,
    }),

    defineField({
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      of: [{type: 'string'}],
    }),

    defineField({
      name: 'itinerary',
      title: 'Itinerary',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'itineraryDay',
          title: 'Itinerary Day',

          fields: [
            defineField({
              name: 'day',
              title: 'Day',
              type: 'number',
              validation: (Rule) => Rule.required().integer().positive(),
            }),

            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 4,
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'overnight',
              title: 'Overnight',
              type: 'string',
            }),
          ],

          preview: {
            select: {
              day: 'day',
              title: 'title',
              overnight: 'overnight',
            },
            prepare({day, title, overnight}) {
              return {
                title: `Day ${day}: ${title}`,
                subtitle: overnight ? `Overnight: ${overnight}` : '',
              }
            },
          },
        },
      ],
    }),

    defineField({
      name: 'inclusions',
      title: 'Inclusions',
      type: 'array',
      of: [{type: 'string'}],
    }),

    defineField({
      name: 'exclusions',
      title: 'Exclusions',
      type: 'array',
      of: [{type: 'string'}],
    }),

    defineField({
      name: 'placesCovered',
      title: 'Places We Cover',
      type: 'array',
      of: [{type: 'string'}],
    }),

    defineField({
      name: 'idealFor',
      title: 'Ideal For / Experience',
      type: 'array',
      of: [{type: 'string'}],
    }),

    defineField({
      name: 'importantInformation',
      title: 'Important Information',
      type: 'array',
      of: [{type: 'string'}],
    }),

    defineField({
      name: 'mapLink',
      title: 'Google Map Link',
      type: 'url',
      validation: (Rule) => Rule.uri({scheme: ['http', 'https']}),
    }),
  ],

  preview: {
    select: {
      title: 'title',
      tourName: 'tour.name',
      duration: 'duration',
      media: 'coverImage',
    },
    prepare({title, tourName, duration, media}) {
      return {
        title,
        subtitle: [tourName, duration].filter(Boolean).join(' • '),
        media,
      }
    },
  },
})
