import { RetrieveMedicineInformationOutput } from '@/ai/flows/retrieve-medicine-information';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Pill, Info, AlertTriangle, GitCompare } from 'lucide-react';
import { Separator } from '../ui/separator';

interface MedicineCardProps {
  medicine: RetrieveMedicineInformationOutput;
}

const SectionHeader = ({ icon, title }: { icon: React.ReactNode, title: string }) => (
    <div className="flex items-center gap-2 mb-4">
        {icon}
        <h3 className="font-semibold text-gray-500 tracking-wider text-sm uppercase">{title}</h3>
    </div>
);

export function MedicineCard({ medicine }: MedicineCardProps) {
    const { name, activeSalt, strength, price, usage, recommendedDosage, sideEffects, type, risk } = medicine;

    const riskColor = risk === 'High' ? 'destructive' : risk === 'Moderate' ? 'secondary' : 'default';

  return (
    <Card className="overflow-hidden shadow-sm rounded-xl bg-white p-4 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
                <CardHeader className="p-0 mb-6">
                    <div className="flex items-center gap-3 flex-wrap">
                        <h1 className="text-4xl font-bold font-headline capitalize">{name}</h1>
                        {risk && <Badge variant={riskColor} className={risk === 'Moderate' ? 'bg-orange-400 text-white' : ''}>{risk}</Badge>}
                    </div>
                    <p className="text-muted-foreground text-lg">{activeSalt}</p>
                </CardHeader>

                <CardContent className="p-0 space-y-8">
                    <section>
                        <SectionHeader icon={<Info className="w-4 h-4 text-blue-500" />} title="Composition" />
                        <div className="bg-gray-50 rounded-lg p-4">
                           <Button variant="outline" className="bg-white">{activeSalt} {strength}</Button>
                           <div className="flex justify-between items-center mt-4 text-sm">
                                <div className="text-gray-500">Active Salt</div>
                                <div className="font-medium">{activeSalt}</div>
                           </div>
                           <Separator className="my-2" />
                           <div className="flex justify-between items-center text-sm">
                                <div className="text-gray-500">Strength</div>
                                <div className="font-medium">{strength}</div>
                           </div>
                           <Separator className="my-2" />
                           <div className="flex justify-between items-center text-sm">
                                <div className="text-gray-500">Price</div>
                                <div className="font-medium text-green-600">${price.toFixed(2)}</div>
                           </div>
                        </div>
                    </section>

                    <section>
                        <SectionHeader icon={<Info className="w-4 h-4 text-blue-500" />} title="Usage" />
                        <p className="text-muted-foreground">{usage}</p>
                        <div className="mt-4 bg-teal-50 border border-teal-200 text-teal-800 rounded-lg p-4 text-sm">
                            <h4 className="font-semibold mb-1">Recommended Dosage</h4>
                            <p>{recommendedDosage}</p>
                        </div>
                    </section>

                    <section>
                        <SectionHeader icon={<AlertTriangle className="w-4 h-4 text-red-500" />} title="Possible Side Effects" />
                        <div className="flex flex-wrap gap-2">
                            {sideEffects.map(effect => (
                                <Badge key={effect} variant="outline" className="text-red-500 border-red-300 bg-red-50">{effect}</Badge>
                            ))}
                        </div>
                    </section>
                </CardContent>
            </div>
            <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start gap-2 bg-teal-50 border-teal-200 text-teal-800 hover:bg-teal-100">
                    <Pill className="w-4 h-4" /> {type}
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                    <GitCompare className="w-4 h-4" /> Compare
                </Button>
            </div>
        </div>
    </Card>
  );
}
