import { ReviewForm } from "@/components/ReviewForm";
import { Section } from "@/components/Section";
import { createClient } from "@/lib/supabase/server";
import type { Review } from "@/types/database";

export default async function ReviewsPage() {
  const supabase = await createClient();
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  const publishedReviews = (reviews ?? []) as Review[];

  return (
    <Section eyebrow="testimonials" title="Review Customer">
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <ReviewForm />
        <div className="grid gap-4">
          {publishedReviews.map((review) => (
            <article className="premium-card rounded-3xl p-5" key={review.id}>
              <p className="text-[#d9a441]">{"★".repeat(review.rating)}</p>
              <h3 className="font-bold">{review.name}</h3>
              <p className="text-[#fff1d2cc]">{review.comment}</p>
              {review.admin_reply ? <p className="mt-3 rounded-2xl bg-[#1f8f8522] p-3 text-sm">Admin: {review.admin_reply}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
