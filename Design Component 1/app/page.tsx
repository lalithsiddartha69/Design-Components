import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  cn,
} from "../src/Components";

export default function Page() {
  return (
    <main className="preview-shell">
      <h1 className="preview-title">Card Component Preview</h1>

      <section className="preview-grid">
        <Card className={cn("bg-white", "border-slate-200")}>
          <CardHeader>
            <CardTitle>Pro Plan</CardTitle>
            <CardDescription>Best for teams shipping weekly.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="card-text">
              Includes advanced analytics, priority support, and unlimited projects.
            </p>
          </CardContent>
          <CardFooter>
            <button className={cn("cta-btn", "rounded-xl")}>Start Free Trial</button>
          </CardFooter>
        </Card>

        <Card className={cn("bg-white", "border-slate-200")}>
          <CardHeader>
            <CardTitle>User Profile</CardTitle>
            <CardDescription>Quick profile overview.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="card-text">Name: Alex Doe</p>
            <p className="card-text">Role: Frontend Developer</p>
          </CardContent>
          <CardFooter>
            <button className={cn("secondary-btn", "rounded-xl")}>View Details</button>
          </CardFooter>
        </Card>
      </section>
    </main>
  );
}
