
import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

import dashboardImage from '../assets/workforce-platform/dashboard.png'
import propertyManagementImage from '../assets/workforce-platform/property-management.png'
import profileSettingsImage from '../assets/workforce-platform/profile-settings.png'
import enquiriesProposalsImage from '../assets/workforce-platform/enquiries-proposals.png'

const galleryItems = [
  {
    number: '01',
    title: 'Landlord dashboard',
    description:
      'An overview of property activity, enquiries, proposals, and account setup progress.',
    image: dashboardImage,
    className: 'gallery-featured',
  },
  {
    number: '02',
    title: 'Property management',
    description:
      'Interfaces for viewing and editing property details, amenities, bedrooms, and photos.',
    image: propertyManagementImage,
    className: '',
  },
  {
    number: '03',
    title: 'Profile and settings',
    description:
      'Business information, emergency contacts, house rules, and account security.',
    image: profileSettingsImage,
    className: '',
  },
  {
    number: '04',
    title: 'Enquiries and proposals',
    description:
      'Landlord-facing views for accommodation requests and proposal-related workflows.',
    image: enquiriesProposalsImage,
    className: '',
  },
]

function ProjectGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <>
      <div className="project-gallery">
        {galleryItems.map((item) => (
          <article
            className={`gallery-item ${item.className}`}
            key={item.number}
          >
            <button
              type="button"
              className="gallery-image-button"
              onClick={() => setSelectedImage(item.image)}
              aria-label={`Enlarge ${item.title} screenshot`}
            >
              <img
                src={item.image}
                alt={`${item.title} interface from Interim Stays V2`}
                className="gallery-image"
                loading="lazy"
              />

              <span className="gallery-zoom">
                <ZoomIn size={18} />
              </span>
            </button>

            <div className="gallery-caption">
              <span>{item.number}</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged project screenshot"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close enlarged image"
          >
            <X size={24} />
          </button>

          <img
            src={selectedImage}
            alt="Enlarged Interim Stays V2 application screenshot"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}

export default ProjectGallery
