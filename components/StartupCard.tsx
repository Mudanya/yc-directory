import { formatDate } from "@/lib/utils";
import { EyeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { Author, Startup } from "@/sanity.types";
export type StartupCardType = Omit<Startup,"author"> & {author?:Author}
const StartupCard = ({ post }: { post: StartupCardType }) => {
  const {
    _createdAt,
    _id,
    author,
    title,
    views,
    description,
    image,
    category,
  } = post;
  return (
    <div className="startup-card group">
      <div className="flex-between">
        <p className="startup_card_date">{formatDate(_createdAt)}</p>
        <div className="flex gap-1.5">
          <EyeIcon className="text-primary size-6" />
          <span className="text-16-medium">{views}</span>
        </div>
      </div>
      <div className="mt-5 flex-between gap-5">
        <div className="flex-1">
          <Link href={`/user/${author?._id}`}>
            <p className="text-16-medium line-clamp-1">{author?.name}</p>
          </Link>
          <Link href={`/startup/${_id}`}>
            <h3 className="text-26-semibold line-clamp-1">{title}</h3>
          </Link>
        </div>
        <Link href={`/user/${author?._id}`}>
          <Image
            src={author?.image ?? "https://placehold.co/40x40/png"}
            alt={author?.name ?? "author"}
            width={40}
            height={40}
            className="rounded-full"
          />
        </Link>
      </div>
      <Link href={`/startup/${_id}`}>
        <p className="startup-card_desc">{description}</p>
        <img src={image} alt={title} className="startup-card_img" />
      </Link>
      <div className="flex-between mt-5 gap-3">
        <Link href={`/?query=${category?.toLowerCase()}`}>{category}</Link>
        <Button asChild className="startup-card_btn">
          <Link href={`/startup/${_id}`}>Description</Link>
        </Button>
      </div>
    </div>
  );
};

export default StartupCard;
