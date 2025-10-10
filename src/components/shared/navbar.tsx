import { navLinks } from "@/constants";
import { Button } from "../ui/button";
import { ModeToggle } from "./mode-toggle";
import { Link, useNavigate } from "react-router";
import { useUserState } from "@/stores/user.store";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { CiLogout } from "react-icons/ci";
import { CgGym } from "react-icons/cg";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase";

const Navbar = () => {
  const { user, setUser } = useUserState();
  const navigate = useNavigate();

  const onLogout = () => {
    signOut(auth);
    setUser(null);
    navigate("/auth");
  };

  console.log(user);

  return (
    <div className="w-full h-[10vh] border-b fixed inset-0 z-50 bg-background">
      <div className="container max-w-6xl mx-auto h-full flex justify-between items-center">
        <Link to={"/"}>
          <h1 className="text-2xl font-bold uppercase">workout</h1>
        </Link>
        <div className="flex items-center gap-3">
          {navLinks.map((nav) => (
            <a
              href={nav.path}
              key={nav.path}
              className="font-medium hover:underline"
            >
              {nav.label}
            </a>
          ))}
          <ModeToggle />
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild className="cursor-pointer">
                <Avatar>
                  <AvatarImage src={user.photoURL!} />
                  <AvatarFallback>{user.displayName?.charAt(0)}</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-60">
                <div className="flex flex-col justify-between gap-2">
                  <DropdownMenuItem className="cursor-pointer">
                    <Avatar>
                      <AvatarImage src={user.photoURL!} />
                      <AvatarFallback>{user.displayName![0]}</AvatarFallback>
                    </Avatar>
                    <div className="ml-2 bg-clip-text">{user.displayName}</div>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={() => {
                      navigate("/dashboard");
                    }}
                  >
                    <CgGym /> <p className="ml-4">Go Gym</p>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="bg-destructive cursor-pointer"
                    onClick={onLogout}
                  >
                    <CiLogout />
                    <p className="ml-4">Logout</p>
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to={"/auth"}>
              <Button variant={"secondary"}>Join Free</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
