import os, subprocess, sys
import frontmatter
from substack import Api

before = os.environ["BEFORE"]
api = Api(cookies_string=os.environ["COOKIES_STRING"],
          publication_url=os.environ["PUBLICATION_URL"])

for path in sys.argv[1:]:
    post = frontmatter.load(path)
    if not post.get("shootToSubstack"):
        continue
    old = subprocess.run(["git", "show", f"{before}:{path}"],
                         capture_output=True, text=True)
    if old.returncode == 0 and frontmatter.loads(old.stdout).get("shootToSubstack"):
        continue  # toggle was already on, so don't duplicate
    body = post.content.replace("](/uploads/", "](public/uploads/")
    api.create_draft_from_markdown(title=post["title"],
                                   subtitle=post.get("description", ""),
                                   markdown=body)
    print("Drafted:", path)