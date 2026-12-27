import Image from 'next/image';
import { MessageCircle } from 'lucide-react';
import { products } from '@/data/products';
import { createWhatsAppLink } from '@/lib/whatsapp';

export function Products() {
  return (
    <section id="products" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" /> Explore our range
            </div>
            <h2 className="section-heading mt-5 max-w-2xl">
              Essentials for the people you care about.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-slate-500 lg:pb-2">
            Browse a selection of categories and message us to enquire about a product.
          </p>
        </div>
        <div className="reference-product-grid mt-12">
          {products.map(product => (
            <article key={product.name} className="product-card group">
              <div className="product-image">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
                  className="object-contain transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="product-card-content">
                <p className="product-category">{product.category}</p>
                <h3 className="product-name">{product.name}</h3>
                <a
                  href={createWhatsAppLink(product.name)}
                  target="_blank"
                  rel="noreferrer"
                  className="product-enquiry-button"
                >
                  <MessageCircle size={16} strokeWidth={2.2} />
                  Enquire on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-xs leading-5 text-slate-400">
          Product images and categories are for demonstration. Availability and pricing may vary.
          Prescription medicines are supplied only against a valid prescription and applicable
          requirements.
        </p>
      </div>
    </section>
  );
}
