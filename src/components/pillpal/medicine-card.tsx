import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dna, Pill, ShieldAlert, TestTube2 } from 'lucide-react';

interface MedicineCardProps {
  name: string;
  info: string;
}

const getHashIndex = (str: string, max: number) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash) % max;
};

const parseInfo = (info: string) => {
    const sections: { [key: string]: string[] } = {};
    const keyMap: { [key: string]: string } = {
        'uses': 'uses',
        'dosage': 'dosage',
        'side effects': 'sideEffects',
        'warnings': 'warnings'
    };

    const lines = info.split('\n').filter(line => line.trim() !== '');
    let currentKey = 'description';
    sections[currentKey] = [];

    const sectionHeadersRegex = new RegExp(`^(${Object.keys(keyMap).join('|')}):?`, 'i');

    for (const line of lines) {
        const match = line.match(sectionHeadersRegex);
        if (match) {
            const header = match[1].toLowerCase();
            currentKey = keyMap[header];
            sections[currentKey] = [line.substring(match[0].length).trim()];
        } else {
            if (!sections[currentKey]) sections[currentKey] = [];
            sections[currentKey].push(line.trim());
        }
    }

    const joinContent = (key: string) => (sections[key] || []).join(' ') || 'Not available.';

    const hasContent = Object.keys(keyMap).some(k => sections[keyMap[k]] && sections[keyMap[k]].length > 0);

    if (!hasContent && (sections.description || []).join(' ').length > 100) {
        return {
            description: info,
            uses: 'Not available.',
            dosage: 'Not available.',
            sideEffects: 'Not available.',
            warnings: 'Not available.',
        };
    }
    
    const description = joinContent('description');
    return {
        description: description === 'Not available.' ? '' : description,
        uses: joinContent('uses'),
        dosage: joinContent('dosage'),
        sideEffects: joinContent('sideEffects'),
        warnings: joinContent('warnings'),
    };
};

export function MedicineCard({ name, info }: MedicineCardProps) {
  const imageIndex = getHashIndex(name, PlaceHolderImages.length);
  const placeholder = PlaceHolderImages[imageIndex];
  const parsedInfo = parseInfo(info);

  return (
    <Card className="overflow-hidden shadow-lg rounded-xl">
      <CardHeader className="p-0">
        <div className="relative w-full h-64">
          <Image
            src={placeholder.imageUrl}
            alt={placeholder.description}
            data-ai-hint={placeholder.imageHint}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <CardTitle className="text-4xl font-headline font-bold text-white capitalize">
              {name}
            </CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {parsedInfo.description && <p className="text-muted-foreground mb-6 text-base">{parsedInfo.description}</p>}
        
        <Accordion type="multiple" className="w-full space-y-2">
          <AccordionItem value="item-1" className="border rounded-lg px-4 bg-white/50">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline"><TestTube2 className="mr-3 h-5 w-5 text-primary" />Uses</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground pt-2 pb-4">
              {parsedInfo.uses}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="border rounded-lg px-4 bg-white/50">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline"><Pill className="mr-3 h-5 w-5 text-primary" />Dosage</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground pt-2 pb-4">
              {parsedInfo.dosage}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className="border rounded-lg px-4 bg-white/50">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline"><Dna className="mr-3 h-5 w-5 text-primary" />Side Effects</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground pt-2 pb-4">
              {parsedInfo.sideEffects}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4" className="border rounded-lg px-4 bg-white/50">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline"><ShieldAlert className="mr-3 h-5 w-5 text-primary" />Warnings</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground pt-2 pb-4">
              {parsedInfo.warnings}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
