def analyze_build(text):
    lines = text.split("\n")

    steps = []
    slowest = {"name": "", "time": 0}

    for line in lines:
        if "-" in line:
            name, time = line.split("-")
            time = int(time.strip())

            steps.append({"name": name.strip(), "time": time})

            if time > slowest["time"]:
                slowest = {"name": name.strip(), "time": time}

    return {
        "steps": steps,
        "bottleneck": slowest,
        "suggestion": f"Optimize '{slowest['name']}' step (takes {slowest['time']}s)"
    }