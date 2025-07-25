// ./schemas/heroSlideshow.js
export default {
    name: 'heroSlideshow',
    title: 'Hero Slideshow',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string'
      },
      {
        name: 'slides',
        title: 'Slides',
        type: 'array',
        of: [
          {
            type: 'image',
            options: {
              hotspot: true
            },
            fields: [
              {
                name: 'caption',
                title: 'Caption',
                type: 'string'
              }
            ]
          }
        ]
      }
    ]
  }
  