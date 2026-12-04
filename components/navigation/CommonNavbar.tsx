import Container from "@/components/layout/Container";

import Logo from "./Logo";
import ThemeToggle from "@/components/theme/ThemeToggle";

interface CommonNavbarProps {
    showLearning?: boolean;
}

export default function CommonNavbar({
    showLearning = false,
}: CommonNavbarProps) {
    return (
        <div className="w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
            <Container className="flex h-14 items-center gap-2 sm:h-16">
                {/* Logo */}
                <div className="shrink-0">
                    <Logo />
                </div>

                {/* Actions */}
                <div className="ml-auto flex shrink-0 items-center gap-3">
                    {showLearning && (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Learning
                        </div>
                    )}

                    <div className={showLearning ? "hidden sm:block" : ""}>
                        <ThemeToggle />
                    </div>
                </div>
            </Container>
        </div>
    );
}