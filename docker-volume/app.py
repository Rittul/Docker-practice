from datetime import datetime

def write_current_timestamp(file_path: str = "/app/data/timestamp.txt") -> None:
	current_timestamp = datetime.now().isoformat()
	with open(file_path, "a", encoding="utf-8") as file:
		file.write(f"{current_timestamp}\n")

if __name__ == "__main__":
	write_current_timestamp()
	print("Current timestamp written to timestamp.txt")