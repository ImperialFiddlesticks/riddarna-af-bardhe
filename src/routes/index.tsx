import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="main-container">
      <div className="top-image">
        <h1>Riddarna af Bardhe</h1>
      </div>
      <div className="info-container">
        <div className="info-box">
          <Card className="bg-transparent border-0 shadow-none">
            <CardContent className="p-0 flex flex-col lg:flex-row items-center gap-6">
              <img
                alt="riddare"
                src="/riddare.jpg"
                className="w-full lg:w-[420px] h-[240px] lg:h-[260px] object-cover shadow-md"
              />
              <div className="text-center lg:text-left">
                <CardHeader className="p-0">
                  <CardTitle className="section-headline mb-2 text-dark">
                    Föreningen
                  </CardTitle>
                </CardHeader>
                <p className="text-text-body">
                  Riddarna af Bardhe är en ideell förening i Bålsta som håller
                  på med tornerspel — med en hyfsat unik twist. Hos oss kan du
                  träna för och delta i tornerspel som riddare utan att äga din
                  egen häst, tack vare ett nära samarbete med Apalle gårds
                  ridskola. Här finns plats för alla, oavsett om du vill rida
                  eller inte.
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-transparent border-0 shadow-none">
            <CardContent className="p-0 flex flex-col lg:flex-row items-center gap-6">
              <div className="text-center lg:text-left">
                <CardHeader className="p-0">
                  <CardTitle className="section-headline mb-2 text-dark">
                    Tornerspel
                  </CardTitle>
                </CardHeader>
                <p className="text-text-body">
                  För en medeltida riddare var tornerspelen en av de viktigaste
                  sysselsättningarna — en arena för att visa styrka, tapperhet
                  och ridderlig dygd. Det som en gång var blodiga krigsövningar
                  utvecklades genom seklerna till ordnade tävlingar med tydliga
                  regler. Idag lever den traditionen vidare, med moment på
                  rännarbanan och det som kallas skill at arms.
                </p>
              </div>
              <img
                alt="riddare"
                src="/riddare2.jpg"
                className="w-full lg:w-[420px] h-[240px] lg:h-[260px] object-cover shadow-md"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
