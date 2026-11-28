import NotFoundBackground from "./NotFoundBackground";
import NotFoundContent from "./NotFoundContent";
import NotFoundFooter from "./NotFoundFooter";
import NotFoundHeader from "./NotFoundHeader";

const NotFoundPage = () => {
  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-background">
      <NotFoundBackground />
      <NotFoundHeader />
      <NotFoundContent />
      <NotFoundFooter />
    </main>
  );
};

export default NotFoundPage;
