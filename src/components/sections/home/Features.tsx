'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Zap, Users, Globe, Lock, Smartphone } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  sectionTitle: 'Why Choose TestSite',
  sectionSubtitle: 'Everything you need to succeed in the digital world',
  ctaText: 'Get Started Today',
  ctaHref: '/signup',
  features: [
    {
      id: 'security',
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-grade encryption and security protocols to protect your data and ensure compliance with industry standards.',
    },
    {
      id: 'performance',
      icon: 'Zap',
      title: 'Lightning Fast',
      description:
        'Optimized infrastructure delivering sub-second response times and 99.9% uptime guarantee for your applications.',
    },
    {
      id: 'collaboration',
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Seamless collaboration tools that enable your team to work together efficiently across projects and departments.',
    },
    {
      id: 'global',
      icon: 'Globe',
      title: 'Global Reach',
      description:
        'Worldwide CDN and edge computing capabilities ensuring optimal performance for users across the globe.',
    },
    {
      id: 'privacy',
      icon: 'Lock',
      title: 'Privacy First',
      description:
        'Complete data privacy controls with GDPR compliance and transparent data handling practices built-in.',
    },
    {
      id: 'mobile',
      icon: 'Smartphone',
      title: 'Mobile Ready',
      description:
        'Responsive design and mobile-first approach ensuring perfect experience across all devices and platforms.',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Shield,
      Zap,
      Users,
      Globe,
      Lock,
      Smartphone,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Shield;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className="bg-card text-card-foreground border-border hover:bg-accent/50 transition-colors duration-300"
            >
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center space-y-4">
                  {/* Icon */}
                  <div className="bg-primary text-primary-foreground p-4 rounded-full">
                    {getIcon(feature.icon)}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button
            onClick={handleCTAClick}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
