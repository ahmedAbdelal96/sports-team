import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
export default function AvatarCard({
  imgUrl,
  name,
  description,
}: {
  name: string;
  imgUrl: string;
  description?: string;
}) {
  //get first two letters of first two words if exist in name
  const fallback = name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  return (
    <div className="flex gap-3">
      <Avatar>
        <AvatarImage src={imgUrl} alt={name} />
        <AvatarFallback>{fallback}</AvatarFallback>
      </Avatar>
      <div className="flex flex-col justify-center">
        <span className="font-semibold tracking-tight">{name}</span>
        <span className="leading-none text-sm text-muted-foreground">
          {description}
        </span>
      </div>
    </div>
  );
}
